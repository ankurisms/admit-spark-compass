export const CONTACT_EMAIL = "hello@nailadmits.com";
export const ENQUIRY_NOTE_LIMIT = 2000;
export const ENQUIRY_NOTE_WARNING = 1800;

export function limitEnquiryNote(note: string) {
  return note.slice(0, ENQUIRY_NOTE_LIMIT);
}

export function enquiryEmailLinks(service: string, degree: string, brief: string) {
  const subject = encodeURIComponent(`NailAdmits enquiry: ${service} (${degree})`);
  const body = encodeURIComponent(brief);
  return {
    mailto: `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${subject}&body=${body}`,
  };
}
