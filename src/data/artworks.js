const BASE_ITEMS = [
  {
    id: "art-01",
    file: "/artworks/D1.png",
    title: "Obra de Colección 01",
    category: "Pintura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$18,500 USD",
    scaleRatio: 1.15
  },
  {
    id: "art-02",
    file: "/artworks/D2.PNG",
    title: "Obra de Colección 02",
    category: "Pintura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$24,200 USD",
    scaleRatio: 1.05
  },
  {
    id: "art-03",
    file: "/artworks/D3.PNG",
    title: "Obra de Colección 03",
    category: "Pintura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$15,900 USD",
    scaleRatio: 1.0
  },
  {
    id: "art-04",
    file: "/artworks/D4.PNG",
    title: "Obra de Colección 04",
    category: "Pintura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "En Reserva",
    price: "$31,400 USD",
    scaleRatio: 1.1
  },
  {
    id: "art-05",
    file: "/artworks/D5.PNG",
    title: "Obra de Colección 05",
    category: "Pintura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$19,800 USD",
    scaleRatio: 1.0
  },
  {
    id: "art-06",
    file: "/artworks/D6.PNG",
    title: "Obra de Colección 06",
    category: "Pintura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$27,600 USD",
    scaleRatio: 1.05
  },
  {
    id: "art-07",
    file: "/artworks/D7.PNG",
    title: "Obra de Colección 07",
    category: "Pintura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$14,300 USD",
    scaleRatio: 0.95
  },
  {
    id: "art-08",
    file: "/artworks/D8.PNG",
    title: "Obra de Colección 08",
    category: "Mobiliario y Artes Decorativas",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$36,500 USD",
    scaleRatio: 1.1
  },
  {
    id: "art-09",
    file: "/artworks/D9.jpg",
    title: "Obra de Colección 09",
    category: "Pintura",
    century: "Siglo XXI",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$42,000 USD",
    scaleRatio: 1.2
  },
  {
    id: "art-10",
    file: "/artworks/D10.jpg",
    title: "Obra de Colección 10",
    category: "Escultura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "En Reserva",
    price: "$29,500 USD",
    scaleRatio: 0.95
  },
  {
    id: "art-11",
    file: "/artworks/D11.jpg",
    title: "Obra de Colección 11",
    category: "Escultura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$22,700 USD",
    scaleRatio: 0.95
  },
  {
    id: "art-12",
    file: "/artworks/D12.jpg",
    title: "Obra de Colección 12",
    category: "Pintura",
    century: "Siglo XXI",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Disponible",
    price: "$33,900 USD",
    scaleRatio: 1.15
  },
  {
    id: "art-13",
    file: "/artworks/D13.jpg",
    title: "Obra de Colección 13",
    category: "Escultura",
    century: "Siglo XX",
    year: "Por confirmar",
    dimensions: "Por confirmar",
    status: "Colección Privada",
    price: "$46,800 USD",
    scaleRatio: 1.0
  }
];

export const ARTWORKS_DATA = BASE_ITEMS.map((item, idx) => ({
  id: item.id,
  title: item.title,
  artist: "Autor por confirmar",
  school: "Colección Latin Arts",
  year: item.year,
  century: item.century,
  category: item.category,
  medium: "Técnica y soporte por confirmar en ficha definitiva",
  dimensions: item.dimensions,
  status: item.status,
  price: item.price,
  provenance: "Registro de procedencia y archivo histórico en preparación.",
  certificate: "Certificado de autenticidad y peritaje disponible bajo solicitud.",
  featured: idx < 4,
  coverImage: item.file,
  detailImages: [item.file],
  description: "Descripción curatorial en preparación. En una próxima actualización se agregará la reseña histórica, autoría y detalles técnicos completos de esta pieza.",
  exhibition: "Colección Seleccionada 2026",
  scaleRatio: item.scaleRatio
}));

export const EXHIBITIONS_DATA = [
  {
    id: "exh-01",
    title: "Selección Curatorial · Colección Principal",
    subtitle: "Obras seleccionadas del acervo de Latin Arts & Antiques",
    dates: "Noviembre 2026 — Febrero 2027",
    location: "Salón Principal & Galería Digital",
    curator: "Curaduría Latin Arts",
    bannerImage: "/artworks/D1.png",
    totalPieces: 13,
    synopsis: "Una muestra representativa de las piezas actualmente disponibles en nuestro acervo, abierta para consulta privada y adquisición."
  },
  {
    id: "exh-02",
    title: "Diálogos de Materia, Color y Forma",
    subtitle: "Pintura y Escultura de Colección",
    dates: "Próximamente: Marzo — Mayo 2027",
    location: "Galería de Escultura y Obra Plástica",
    curator: "Curaduría Latin Arts",
    bannerImage: "/artworks/D9.jpg",
    totalPieces: 8,
    synopsis: "Recorrido por texturas, volúmenes y composiciones cromáticas seleccionadas para colecciones privadas e institucionales."
  }
];

export const GALLERY_INFO = {
  name: "LATIN ARTS & ANTIQUES",
  tagline: "Alta Galería de Arte y Coleccionismo Internacional",
  founded: "1994",
  addresses: [
    { city: "Ciudad de México", address: "Campos Elíseos 204, Polanco", phone: "+52 (55) 5280-9940" },
    { city: "Madrid / Consulta Privada", address: "Calle de Claudio Coello 45, Salamanca", phone: "+34 91 435 8820" }
  ],
  contactEmail: "concierge@latinartsantique.com",
  whatsapp: "+52 55 5280 9940",
  socials: {
    instagram: "@latinartsantique",
    artsy: "latinarts-gallery",
    invaluable: "latin-arts-antiques"
  }
};
