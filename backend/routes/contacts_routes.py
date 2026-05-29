# backend/routes/contacts_routes.py
# ─────────────────────────────────────────────────────────────────────────────
# API routes for emergency contacts.
#
#   GET    /api/contacts          → list all contacts
#   POST   /api/contacts          → add a new contact
#   DELETE /api/contacts/<id>     → delete a contact by id
# ─────────────────────────────────────────────────────────────────────────────

from flask import Blueprint, request, jsonify
from services.contacts_service import get_all_contacts, add_contact, delete_contact
from utils.helpers import success_response, error_response, validate_contact

# Blueprint groups all contact-related routes together
contacts_bp = Blueprint("contacts", __name__)


@contacts_bp.route("/contacts", methods=["GET"])
def list_contacts():
    """Return all emergency contacts."""
    contacts = get_all_contacts()
    return jsonify(success_response(contacts, f"{len(contacts)} contacts found"))


@contacts_bp.route("/contacts", methods=["POST"])
def create_contact():
    """Add a new emergency contact."""
    data = request.get_json()

    # Validate input
    is_valid, error_msg = validate_contact(data)
    if not is_valid:
        return jsonify(error_response(error_msg)), 400

    contact = add_contact(
        name=data["name"],
        relation=data["relation"],
        phone=data["phone"],
    )
    return jsonify(success_response(contact, "Contact added successfully")), 201


@contacts_bp.route("/contacts/<contact_id>", methods=["DELETE"])
def remove_contact(contact_id):
    """Delete a contact by its id."""
    deleted = delete_contact(contact_id)
    if not deleted:
        return jsonify(error_response("Contact not found", 404)), 404
    return jsonify(success_response({"id": contact_id}, "Contact deleted"))
