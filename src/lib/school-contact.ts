import "server-only";

function phoneNumber(value: string | undefined) {
  const number = value?.trim().replace(/[\s()-]/g, "");
  return number && /^\+[1-9]\d{7,14}$/.test(number) ? number : undefined;
}

function httpsUrl(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    return undefined;
  }
}

const phone = phoneNumber(process.env.SCHOOL_PHONE);
const whatsapp = phoneNumber(process.env.SCHOOL_WHATSAPP);
const email = process.env.SCHOOL_EMAIL?.trim();

export const schoolContact = {
  phone,
  call: phone ? "tel:" + phone : undefined,
  whatsapp: whatsapp ? "https://wa.me/" + whatsapp.slice(1) : undefined,
  email: email && /^[^\s?&<>@]+@[^\s?&<>@]+\.[^\s?&<>@]+$/.test(email) ? email : undefined,
  directions: httpsUrl(process.env.SCHOOL_DIRECTIONS_URL),
};
