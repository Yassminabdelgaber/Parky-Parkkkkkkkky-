const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s\-()]{8,20}$/;

export function isValidPhone(value) {
  const trimmed = String(value || "").trim();
  const digits = trimmed.replace(/\D/g, "");
  return PHONE_RE.test(trimmed) && digits.length >= 8 && digits.length <= 15;
}

export function isValidEmail(value) {
  return EMAIL_RE.test(String(value || "").trim());
}

export function validatePartnerForm(form, messages) {
  const errors = {};
  if (String(form.name || "").trim().length < 2) {
    errors.name = messages.nameRequired;
  }
  if (!isValidPhone(form.phone)) {
    errors.phone = messages.phoneInvalid;
  }
  if (!isValidEmail(form.email)) {
    errors.email = messages.emailInvalid;
  }
  if (!String(form.garageName || "").trim()) {
    errors.garageName = messages.garageRequired;
  }
  const spotsNum = Number(form.spots);
  if (!Number.isInteger(spotsNum) || spotsNum < 1) {
    errors.spots = messages.spotsInvalid;
  }
  if (form.type !== "covered" && form.type !== "open") {
    errors.type = messages.typeRequired;
  }
  if (!form.latitude || !form.longitude || !String(form.address || "").trim()) {
    errors.location = messages.locationRequired;
  }
  return errors;
}

export function validateGuardForm(form, messages) {
  const errors = {};
  if (String(form.name || "").trim().length < 2) {
    errors.name = messages.nameRequired;
  }
  if (!isValidPhone(form.phone)) {
    errors.phone = messages.phoneInvalid;
  }
  if (!String(form.garage || "").trim()) {
    errors.garage = messages.garageRequired;
  }
  if (String(form.email || "").trim() && !isValidEmail(form.email)) {
    errors.email = messages.emailInvalid;
  }
  return errors;
}
