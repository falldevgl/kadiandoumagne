export type SiteSettings = {
  name: string;
  subtitle: string;
  location: string;
  whatsappNumber: string;
  whatsappConfirmed: boolean;
  phoneNumber: string;
  email: string;
  address: string;
  paymentAccounts: PaymentAccount[];
  coordinates: { latitude: number; longitude: number } | null;
  openingHours: { service: string; hours: string }[];
  socialLinks: { label: string; url: string }[];
};

export type PaymentOperator = "wave" | "orange_money" | "free_money";

export type PaymentAccount = {
  id: string;
  operator: PaymentOperator;
  number: string;
};

export const brandName = "Kadiandoumagne";

export const businessContactDetails = {
  address: "Embarcadère de Boudody, B.P. 363, 52024 Ziguinchor, Sénégal",
  email: "resa@hotel-kadiandoumagne.com",
  coordinates: { latitude: 12.5884834, longitude: -16.2748988 },
  phoneNumbers: [
    { display: "+221 33.938.80.00", href: "tel:+221339388000" },
  ],
};

export function getBusinessPhoneNumbers(configuredPhone: string) {
  return [
    ...new Set([
      configuredPhone.trim(),
      ...businessContactDetails.phoneNumbers.map(({ display }) => display),
    ].filter(Boolean)),
  ];
}

export const site: SiteSettings = {
  name: "Hôtel Kadiandoumagne",
  subtitle: "Hôtel 3 étoiles",
  location: "Embarcadère de Boudody · Ziguinchor · Casamance",
  whatsappNumber: "",
  whatsappConfirmed: false,
  phoneNumber: "+221 33.938.80.00",
  email: "resa@hotel-kadiandoumagne.com",
  address: "Embarcadère de Boudody, B.P. 363, 52024 Ziguinchor, Sénégal",
  paymentAccounts: [],
  coordinates: businessContactDetails.coordinates,
  openingHours: [],
  socialLinks: [],
};

export const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Hébergement", href: "/hebergement" },
  { label: "Restaurant & Bar", href: "/restaurant" },
  { label: "Galerie", href: "/galerie" },
  { label: "Événements", href: "/evenements" },
  { label: "Contact", href: "/contact" },
];

