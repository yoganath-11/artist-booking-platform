export type Category = "DJ" | "Musician" | "Dancer" | "Magician" | "Band";

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Artist {
  id: string;
  name: string;
  category: Category;
  location: string;
  price: number;
  rating: number;
  reviewCount: number;
  bio: string;
  image: string;
  gallery: string[];
  reviews: Review[];
}

export const mockArtists: Artist[] = [
  {
    id: "a1",
    name: "DJ Nova",
    category: "DJ",
    location: "Mumbai, MH",
    price: 500,
    rating: 4.9,
    reviewCount: 124,
    bio: "Internationally acclaimed DJ known for high-energy sets and seamless mixing across house, techno, and electronic genres. Nova has performed at top clubs worldwide and brings festival-level production to any event.",
    image: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=2671&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2874&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520092362483-3e115fd24e86?q=80&w=2938&auto=format&fit=crop"
    ],
    reviews: [
      { id: "r1", userName: "Sarah T.", rating: 5, comment: "Kept the dance floor packed all night! Incredible song selection.", date: "2023-09-15" },
      { id: "r2", userName: "Mike P.", rating: 4.8, comment: "Great energy and very professional. Highly recommend.", date: "2023-08-22" }
    ]
  },
  {
    id: "a2",
    name: "Aria Strings",
    category: "Musician",
    location: "Delhi, DL",
    price: 350,
    rating: 4.8,
    reviewCount: 89,
    bio: "A classically trained string quartet that blends traditional classical pieces with modern pop covers. Perfect for elegant weddings, corporate galas, and intimate gatherings.",
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=2940&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1563245455-d60f58d0ba5f?q=80&w=2941&auto=format&fit=crop"
    ],
    reviews: [
      { id: "r3", userName: "Elena R.", rating: 5, comment: "Their rendition of 'Yellow' as I walked down the aisle was magical.", date: "2023-07-10" }
    ]
  },
  {
    id: "a3",
    name: "Marcus the Mystic",
    category: "Magician",
    location: "Bangalore, KA",
    price: 800,
    rating: 5.0,
    reviewCount: 205,
    bio: "Award-winning illusionist specializing in close-up magic and mind reading. Marcus interacts effortlessly with crowds, leaving guests amazed and entertained with impossible feats.",
    image: "https://images.unsplash.com/photo-1573030219602-04ebd53f317b?q=80&w=2940&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1533158307587-828f0a76cf46?q=80&w=2940&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614911736637-299f1fa02ed4?q=80&w=2940&auto=format&fit=crop"
    ],
    reviews: [
      { id: "r4", userName: "David L.", rating: 5, comment: "We still can't figure out how he did the card trick. Amazing!", date: "2023-11-04" }
    ]
  },
  {
    id: "a4",
    name: "Rhythm Crew",
    category: "Dancer",
    location: "Hyderabad, TS",
    price: 600,
    rating: 4.7,
    reviewCount: 67,
    bio: "A dynamic hip-hop dance troupe that brings explosive choreography and high energy to any stage. Known for their synchronized performances and interactive workshops.",
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=2938&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=2787&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543326176-57dfb731ddfe?q=80&w=2940&auto=format&fit=crop"
    ],
    reviews: [
      { id: "r5", userName: "Jessica W.", rating: 4.5, comment: "Great energy! Brought the whole event to life.", date: "2023-10-12" }
    ]
  },
  {
    id: "a5",
    name: "The Velvet Tones",
    category: "Band",
    location: "Chennai, TN",
    price: 1200,
    rating: 4.9,
    reviewCount: 152,
    bio: "A versatile 6-piece band covering everything from Motown classics to modern top 40 hits. Real brass section and incredible vocal harmonies.",
    image: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f928?q=80&w=2755&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=2832&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520166012956-add9ba0ee32e?q=80&w=2938&auto=format&fit=crop"
    ],
    reviews: [
      { id: "r6", userName: "Tom B.", rating: 5, comment: "Best wedding band ever. Everyone was on the floor.", date: "2023-05-20" }
    ]
  },
  {
    id: "a6",
    name: "Luna the Illusionist",
    category: "Magician",
    location: "Goa",
    price: 750,
    rating: 4.8,
    reviewCount: 94,
    bio: "Blending storytelling with breathtaking visual magic. Luna's act is elegant, mysterious, and specifically tailored for adult corporate events and high-end private parties.",
    image: "https://images.unsplash.com/photo-1628151241197-0fc4a1aa62e6?q=80&w=2940&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1557008761-ad8bb179069d?q=80&w=2910&auto=format&fit=crop"
    ],
    reviews: [
      { id: "r7", userName: "Sofia M.", rating: 4.8, comment: "Elegant and bewildering. A true artist.", date: "2023-09-02" }
    ]
  },
  {
    id: "a7",
    name: "Flamenco Fuego",
    category: "Dancer",
    location: "Pune, MH",
    price: 400,
    rating: 4.9,
    reviewCount: 45,
    bio: "Authentic Flamenco dancers bringing the passion and rhythm of Spain to your event. Accompanied by live Spanish guitar for a truly immersive experience.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2940&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1533664722510-91542fbc9dc7?q=80&w=2940&auto=format&fit=crop"
    ],
    reviews: [
      { id: "r8", userName: "Carlos V.", rating: 5, comment: "Captivating performance. The live guitar was a huge plus.", date: "2023-10-31" }
    ]
  },
  {
    id: "a8",
    name: "DJ Pulse",
    category: "DJ",
    location: "Kolkata, WB",
    price: 450,
    rating: 4.6,
    reviewCount: 81,
    bio: "Specializes in seamless multi-genre mixing, tailoring the vibe exactly to your crowd. Expert in reading the room and keeping the momentum going.",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2940&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1563604395046-2b47e868a1f7?q=80&w=2938&auto=format&fit=crop"
    ],
    reviews: [
      { id: "r9", userName: "Amanda K.", rating: 4.5, comment: "Great mix of old school and new hits.", date: "2023-11-20" }
    ]
  }
];
