export const FACILITY_PORTAL_URL = 'https://hospitalrecords.lovable.app/auth';
export const PATIENT_PORTAL_URL = 'https://hospitalrecords.lovable.app/patient/auth';

const WHATSAPP_PHONE = '2347037592405';
const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Medinex, I would like to learn about facility onboarding, connecting with other healthcare facilities, patient referrals, and device financing.';

export const getWhatsAppLink = (message = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;