# backend/services/contacts_service.py
# ─────────────────────────────────────────────────────────────────────────────
# In-memory storage and business logic for emergency contacts.
# Data resets when the server restarts (Phase 4 will add a database).
# ─────────────────────────────────────────────────────────────────────────────

import time

# In-memory store — acts like a simple database for now
_contacts = [
    {"id": "1", "name": "Mom",        "relation": "Mother",          "phone": "+91 98765 43210", "priority": 1},
    {"id": "2", "name": "Dr. Sharma", "relation": "Personal Doctor", "phone": "+91 87654 32109", "priority": 2},
    {"id": "3", "name": "Rahul Kumar","relation": "Best Friend",     "phone": "+91 76543 21098", "priority": 3},
]


def get_all_contacts():
    """Return all contacts sorted by priority."""
    return sorted(_contacts, key=lambda c: c["priority"])


def add_contact(name, relation, phone):
    """Add a new contact and return it."""
    new_id = str(int(time.time() * 1000))          # timestamp-based unique id
    priority = len(_contacts) + 1
    contact = {
        "id":       new_id,
        "name":     name.strip(),
        "relation": relation.strip(),
        "phone":    phone.strip(),
        "priority": priority,
    }
    _contacts.append(contact)
    return contact


def delete_contact(contact_id):
    """
    Delete contact by id.
    Returns True if found and deleted, False if not found.
    """
    global _contacts
    original_len = len(_contacts)
    _contacts = [c for c in _contacts if c["id"] != contact_id]

    if len(_contacts) == original_len:
        return False  # not found

    # Re-assign priorities after deletion
    for i, c in enumerate(_contacts):
        c["priority"] = i + 1

    return True


def get_contact_by_id(contact_id):
    """Find a single contact by id."""
    for c in _contacts:
        if c["id"] == contact_id:
            return c
    return None
