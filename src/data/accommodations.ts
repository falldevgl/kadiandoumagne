export type Accommodation = {
  id: string;
  name: string;
  description: string;
  image: string;
  images: string[];
  imageAlt: string;
  capacity?: number;
  maxChildren?: number;
  amenities: string[];
  price?: number;
  beds: { quantity: number; type: string }[];
  published: boolean;
  provisional: boolean;
};

export const accommodations: Accommodation[] = [
  {
    id: "mandika",
    name: "Mandika",
    description:
      "9 chambres de 15 m². Lit de 140 cm, minibar, télévision et salle de bain avec douche. Tarifs publiés au 01/01/2026 : 40 000 FCFA en single, 47 500 FCFA en double.",
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    ],
    imageAlt: "Image d’illustration, ne représentant pas l’hôtel",
    capacity: 2,
    amenities: ["Minibar", "Télévision", "Salle de bain avec douche"],
    beds: [{ quantity: 1, type: "lit de 140 cm" }],
    published: true,
    provisional: false,
  },
  {
    id: "casamance-rez-de-chaussee",
    name: "Casamance · rez-de-chaussée",
    description:
      "6 chambres de 21 m² avec terrasse, un lit de 140 cm et un lit de 90 cm. Tarifs publiés au 01/01/2026 : 45 000 FCFA en single, 53 000 FCFA en double, 83 500 FCFA en triple.",
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    ],
    imageAlt: "Image d’illustration, ne représentant pas l’hôtel",
    capacity: 3,
    amenities: ["Minibar", "Télévision", "Coffre-fort", "Salle de bain avec douche"],
    beds: [
      { quantity: 1, type: "lit de 140 cm" },
      { quantity: 1, type: "lit de 90 cm" },
    ],
    published: true,
    provisional: false,
  },
  {
    id: "casamance-etage",
    name: "Casamance · premier étage",
    description:
      "7 chambres situées au premier étage. Tarifs publiés au 01/01/2026 : 50 000 FCFA en single, 58 000 FCFA en double.",
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    ],
    imageAlt: "Image d’illustration, ne représentant pas l’hôtel",
    capacity: 2,
    amenities: [],
    beds: [],
    published: true,
    provisional: false,
  },
  {
    id: "royaume-rez-de-chaussee",
    name: "Royaume · rez-de-chaussée",
    description:
      "11 chambres de 25 m² avec terrasse. Lit de 180 cm ou deux lits de 90 cm ; troisième lit possible. Tarifs publiés au 01/01/2026 : de 50 000 à 92 000 FCFA selon l’occupation.",
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    ],
    imageAlt: "Image d’illustration, ne représentant pas l’hôtel",
    capacity: 3,
    amenities: ["Minibar", "Télévision", "Coffre-fort", "Salle de bain avec douche"],
    beds: [{ quantity: 1, type: "lit de 180 cm ou deux lits de 90 cm" }],
    published: true,
    provisional: false,
  },
  {
    id: "royaume-etage",
    name: "Royaume · premier étage",
    description:
      "11 chambres situées au premier étage. Tarifs publiés au 01/01/2026 : de 60 000 à 109 500 FCFA selon l’occupation.",
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    ],
    imageAlt: "Image d’illustration, ne représentant pas l’hôtel",
    capacity: 3,
    amenities: [],
    beds: [],
    published: true,
    provisional: false,
  },
  {
    id: "royaume-superieur",
    name: "Royaume supérieur",
    description:
      "3 chambres au premier étage. Tarifs publiés au 01/01/2026 : 75 000 FCFA en single, 85 000 FCFA en double.",
    image:
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1000&q=80",
    ],
    imageAlt: "Image d’illustration, ne représentant pas l’hôtel",
    capacity: 2,
    amenities: [],
    beds: [],
    published: true,
    provisional: false,
  },
];
