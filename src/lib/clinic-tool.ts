import { USING_DUMMY_CONTACTS, type clinic } from "@/data/site";

export const clinicTool = {
  name: "get_clinic_info",
  description: "Get Virtue Aesthetic Clinic’s public contact details, opening hours, directions and consultation enquiry link in Ambattur. Takes no personal information and makes no booking.",
  inputSchema: { type: "object", properties: {}, additionalProperties: false },
  annotations: { readOnlyHint: true },
};

export function clinicInfo(details: typeof clinic, contactUrl: string) {
  return {
    name: details.name,
    contactUrl,
    directions: details.map.directionsUrl,
    ...(!USING_DUMMY_CONTACTS && {
      address: details.address,
      hours: details.hours,
      phone: details.phone.display,
      email: details.emailContact.display,
      whatsapp: details.whatsapp.href,
    }),
  };
}
