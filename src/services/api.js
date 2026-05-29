// src/services/api.js
// ─────────────────────────────────────────────────────────────────────────────
// Central API client for the HelpNear Flask backend.
// All fetch calls go through here so the base URL is configured in one place.
// ─────────────────────────────────────────────────────────────────────────────

const BASE_URL = "http://localhost:5000/api";

// Generic fetch wrapper with error handling
async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const defaultHeaders = { "Content-Type": "application/json" };

  const res = await fetch(url, {
    ...options,
    headers: { ...defaultHeaders, ...options.headers },
  });

  const json = await res.json();

  if (!res.ok) {
    // Throw the server's error message so the UI can display it
    throw new Error(json.message || "Something went wrong");
  }

  return json.data; // our backend always wraps data in { status, message, data }
}

// ── Emergency Contacts ────────────────────────────────────────────────────────

/** Fetch all saved emergency contacts */
export const fetchContacts = () => request("/contacts");

/**
 * Add a new emergency contact
 * @param {{ name: string, relation: string, phone: string }} contact
 */
export const addContact = (contact) =>
  request("/contacts", {
    method: "POST",
    body: JSON.stringify(contact),
  });

/** Delete a contact by its id */
export const deleteContact = (id) =>
  request(`/contacts/${id}`, { method: "DELETE" });

// ── Nearby Places ─────────────────────────────────────────────────────────────

/**
 * Fetch nearby places from the backend.
 * @param {string} category  - "all" | "hospitals" | "pharmacies" | "police" | "blood"
 * @param {object} location  - optional { lat, lng }
 */
export const fetchPlaces = (category = "all", location = null) => {
  let path = `/places?category=${category}`;
  if (location) path += `&lat=${location.lat}&lng=${location.lng}`;
  return request(path);
};

// ── Recommendation ────────────────────────────────────────────────────────────

/**
 * Fetch the top recommended nearby place.
 * @param {string} category  - "all" | "hospitals" | "pharmacies" | "police" | "blood"
 * @param {object} location  - optional { lat, lng }
 */
export const fetchRecommendation = (category = "all", location = null) => {
  let path = `/recommend?category=${category}`;
  if (location) path += `&lat=${location.lat}&lng=${location.lng}`;
  return request(path);
};

// ── Health check ──────────────────────────────────────────────────────────────
export const checkBackendHealth = () => request("/health");

// ── ML Recommendation (Phase 4) ───────────────────────────────────────────────

/**
 * Fetch ML-powered recommendation from the backend.
 * @param {string} category  - "all" | "hospitals" | "pharmacies" | "police" | "blood"
 * @param {object} location  - optional { lat, lng }
 */
export const fetchMLRecommendation = (category = "all", location = null) => {
  let path = `/recommend-ml?category=${category}`;
  if (location) path += `&lat=${location.lat}&lng=${location.lng}`;
  return request(path);
};

/** Check if the ML model is trained and ready */
export const checkMLStatus = () => request("/ml-status");
