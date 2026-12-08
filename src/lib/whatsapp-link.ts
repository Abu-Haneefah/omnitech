import { site } from "@/src/config/site";

export function whatsappLink(service = "", message = "") {
  if (site.whatsapp === "WHATSAPP_URL") return site.whatsapp;
  const text = encodeURIComponent(
    `Hello OmniTech, I am interested in ${service || "starting a project"}.${message ? ` ${message}` : ""}`,
  );
  return `${site.whatsapp}${site.whatsapp.includes("?") ? "&" : "?"}text=${text}`;
}
