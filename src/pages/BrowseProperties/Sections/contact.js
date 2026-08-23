// Used only as a fallback — if a listing's agent record has no phone number
// on file (or the agent lookup failed entirely, see FALLBACK_AGENT in
// PropertiesContext), routing to the general agency line beats sending the
// lead to a broken wa.me link with no number at all.
const AGENCY_FALLBACK_PHONE = "212645234175"; // wa.me format: country code + number, no + or spaces

function sanitizePhone(phone) {
  return (phone || "").replace(/[^\d]/g, "");
}

// `phone` should be the specific listing's agent phone (property.agent.phone)
// so the lead reaches the person actually responsible for that property,
// not a generic inbox.
export function buildWhatsAppLink(propertyTitle, phone) {
  const sanitized = sanitizePhone(phone) || AGENCY_FALLBACK_PHONE;
  const message = `I am interested in '${propertyTitle}' and want to check availability`;
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}
