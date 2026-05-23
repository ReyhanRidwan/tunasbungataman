export const WHATSAPP_NUMBER = "6282123456789"; // Replaceable with real client number
export const WHATSAPP_TEXT = "Halo Tunas Bunga Taman, saya ingin konsultasi mengenai jasa pembuatan taman / landscape rumah saya.";

export const getWhatsAppLink = (textOverride?: string) => {
  const text = encodeURIComponent(textOverride || WHATSAPP_TEXT);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
};

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/tunasbungataman",
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  location: "Jabodetabek & Jawa Barat"
};
