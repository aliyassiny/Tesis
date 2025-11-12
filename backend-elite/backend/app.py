# app.py
import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from db import supabase
from auth import hash_password, verify_password, create_token, decode_token
from functools import wraps

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return jsonify({"message": "Backend BarberShop activo"})

# ---------- Helpers ----------
def require_auth(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        auth = request.headers.get("Authorization", "")
        if not auth.startswith("Bearer "):
            return jsonify({"error":"missing token"}), 401
        token = auth.split(" ")[1]
        try:
            payload = decode_token(token)
        except Exception:
            return jsonify({"error":"invalid token"}), 401
        request.user = payload
        return f(*args, **kwargs)
    return wrapper

# ---------- Auth ----------
@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json() or {}
    cedula = data.get("cedula")
    nombre = data.get("nombre")
    password = data.get("password")
    if not (cedula and nombre and password):
        return jsonify({"error": "campos requeridos"}), 400

    exists = supabase.table("users").select("id").eq("cedula", cedula).execute()
    if exists.data and len(exists.data) > 0:
        return jsonify({"error": "usuario ya existe"}), 400

    hashed = hash_password(password)
    res = supabase.table("users").insert({"cedula": cedula, "nombre": nombre, "password": hashed}).execute()
    return jsonify({"success": True, "user": res.data[0]}), 201

@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    cedula = data.get("cedula")
    password = data.get("password")
    if not (cedula and password):
        return jsonify({"error":"campos requeridos"}), 400

    res = supabase.table("users").select("*").eq("cedula", cedula).execute()
    if not res.data or len(res.data) == 0:
        return jsonify({"error":"credenciales invalidas"}), 401

    user = res.data[0]
    if not verify_password(password, user["password"]):
        return jsonify({"error":"credenciales invalidas"}), 401

    token = create_token({"id": user["id"], "cedula": user["cedula"], "nombre": user["nombre"]})
    return jsonify({"success": True, "token": token, "user": {"id": user["id"], "nombre": user["nombre"], "cedula": user["cedula"]}})

# ---------- Servicios ----------
@app.route("/api/servicios", methods=["GET"])
def get_servicios():
    res = supabase.table("servicios").select("*").order("id", {"ascending": True}).execute()
    return jsonify(res.data or [])

# ---------- Citas ----------
@app.route("/api/citas", methods=["GET"])
@require_auth
def listar_citas():
    user_id = request.user.get("id")
    res = supabase.table("citas").select("*").eq("user_id", user_id).order("fecha", {"ascending": False}).execute()
    return jsonify(res.data or [])

@app.route("/api/citas", methods=["POST"])
@require_auth
def crear_cita():
    data = request.get_json() or {}
    user_id = request.user.get("id")
    servicio_id = data.get("servicio_id")
    fecha = data.get("fecha")
    hora = data.get("hora")
    notas = data.get("notas", "")
    if not (servicio_id and fecha and hora):
        return jsonify({"error":"campos requeridos"}), 400

    res = supabase.table("citas").insert({
        "user_id": user_id,
        "servicio_id": servicio_id,
        "fecha": fecha,
        "hora": hora,
        "notas": notas
    }).execute()
    return jsonify(res.data[0]), 201

@app.route("/api/citas/<int:cita_id>", methods=["PUT"])
@require_auth
def editar_cita(cita_id):
    data = request.get_json() or {}
    user_id = request.user.get("id")
    # Solo permitir editar si la cita pertenece al usuario
    target = supabase.table("citas").select("*").eq("id", cita_id).execute()
    if not target.data or len(target.data) == 0:
        return jsonify({"error":"no encontrada"}), 404
    if target.data[0]["user_id"] != user_id:
        return jsonify({"error":"no autorizado"}), 403

    updates = {}
    for k in ("servicio_id","fecha","hora","notas"):
        if k in data:
            updates[k] = data[k]

    res = supabase.table("citas").update(updates).eq("id", cita_id).execute()
    return jsonify(res.data[0])

@app.route("/api/citas/<int:cita_id>", methods=["DELETE"])
@require_auth
def borrar_cita(cita_id):
    user_id = request.user.get("id")
    target = supabase.table("citas").select("*").eq("id", cita_id).execute()
    if not target.data or len(target.data) == 0:
        return jsonify({"error":"no encontrada"}), 404
    if target.data[0]["user_id"] != user_id:
        return jsonify({"error":"no autorizado"}), 403

    supabase.table("citas").delete().eq("id", cita_id).execute()
    return jsonify({"success": True}), 200

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
