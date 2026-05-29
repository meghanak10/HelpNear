# backend/app.py
# ─────────────────────────────────────────────────────────────────────────────
# HelpNear Flask Backend — Phase 3 + Phase 4 (ML)
# Main entry point. Run with:  python app.py
# ─────────────────────────────────────────────────────────────────────────────

from flask import Flask, jsonify
from flask_cors import CORS

from routes.contacts_routes import contacts_bp
from routes.places_routes import places_bp
from routes.ml_routes import ml_bp          # ← Phase 4 NEW

# ── Create Flask app ──────────────────────────────────────────────────────────
app = Flask(__name__)

# ── Enable CORS ───────────────────────────────────────────────────────────────
CORS(app, resources={r"/api/*": {"origins": "*"}})

# ── Register blueprints ───────────────────────────────────────────────────────
app.register_blueprint(contacts_bp, url_prefix="/api")
app.register_blueprint(places_bp,   url_prefix="/api")
app.register_blueprint(ml_bp,       url_prefix="/api")   # ← Phase 4 NEW

# ── Health check ──────────────────────────────────────────────────────────────
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status":  "ok",
        "message": "HelpNear backend is running 🚨",
        "version": "4.0.0",
    })

# ── 404 handler ───────────────────────────────────────────────────────────────
@app.errorhandler(404)
def not_found(e):
    return jsonify({"status": "error", "message": "Route not found"}), 404

# ── 500 handler ───────────────────────────────────────────────────────────────
@app.errorhandler(500)
def server_error(e):
    return jsonify({"status": "error", "message": "Internal server error"}), 500

# ── Run ───────────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("🚨 HelpNear backend starting on http://localhost:5000")
    print("   Available routes:")
    print("   GET  /api/health")
    print("   GET  /api/contacts")
    print("   POST /api/contacts")
    print("   DEL  /api/contacts/<id>")
    print("   GET  /api/places?category=all|hospitals|pharmacies|police|blood")
    print("   GET  /api/recommend?category=all|hospitals|pharmacies|police|blood")
    print("   GET  /api/recommend-ml?category=all|hospitals|pharmacies|police|blood")
    print("   GET  /api/ml-status")
    app.run(debug=True, port=5000)
