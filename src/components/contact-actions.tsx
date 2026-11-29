import { MessageCircle, Phone } from "lucide-react";
import { schoolContact } from "@/lib/school-contact";

export function ContactActions() {
  if (!schoolContact.call && !schoolContact.whatsapp) return null;

  return (
    <div className="flex flex-wrap gap-3">
      {schoolContact.call && (
        <a className="btn btn-primary" href={schoolContact.call}>
          <Phone aria-hidden="true" className="size-4" />
          Call the school
        </a>
      )}
      {schoolContact.whatsapp && (
        <a className="btn btn-outline" href={schoolContact.whatsapp}>
          <MessageCircle aria-hidden="true" className="size-4" />
          WhatsApp the school
        </a>
      )}
    </div>
  );
}
