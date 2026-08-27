export interface Room {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  period: string;
  location: "inside" | "outside";
  type: "single" | "shareable";
  plan: "with-food" | "without-food";
  facilities: string[];
  sharingCount?: number;
  rating: number;
  reviews: number;
  gallery: string[];
  agentName: string;
  agentPhone: string;
}

// All image paths reference the 8 verified real photos in /public/images/
const IMGS = {
  campusEvening:  "/images/WhatsApp Image 2026-08-17 at 00.50.03.jpeg",
  campusStreet:   "/images/WhatsApp Image 2026-08-17 at 00.50.04 (1).jpeg",
  campusPanorama: "/images/WhatsApp Image 2026-08-17 at 00.50.04.jpeg",
  acTwinRoom:     "/images/WhatsApp Image 2026-08-17 at 00.58.13.jpeg",
  studyDorm:      "/images/WhatsApp Image 2026-08-17 at 00.58.10.jpeg",
  girlsTwin:      "/images/WhatsApp Image 2026-08-17 at 00.58.11.jpeg",
  girlsCozy:      "/images/WhatsApp Image 2026-08-17 at 00.58.12 (1).jpeg",
  tripleRoom:     "/images/WhatsApp Image 2026-08-17 at 00.58.13 (1).jpeg",
};

export const roomsData: Room[] = [
  {
    id: "room-1",
    title: "Campus Elite Single Room",
    description: "Premium single occupancy room situated right inside the university campus. Comes with a full 3-meal boarding plan serving healthy, home-cooked food. Highly recommended for students who want to save transit time.",
    image: IMGS.acTwinRoom,
    price: 6500,
    period: "month",
    location: "inside",
    type: "single",
    plan: "with-food",
    facilities: [
      "24 hour electricity",
      "24 hr water supply",
      "Campus in 5 min walking distance",
      "24hr security",
      "Drinking water supply"
    ],
    rating: 4.8,
    reviews: 12,
    gallery: [IMGS.acTwinRoom, IMGS.campusEvening, IMGS.campusStreet],
    agentName: "Contact",
    agentPhone: `+${import.meta.env.VITE_AGENT_PHONE}`
  },
  {
    id: "room-2",
    title: "Market Road Single Studio",
    description: "A comfortable, independent single room located just outside the campus on Market Road. 24/7 security and a bustling market right at your doorstep. Kitchen area provided for self-cooking; food service is not included.",
    image: IMGS.studyDorm,
    price: 4800,
    period: "month",
    location: "outside",
    type: "single",
    plan: "without-food",
    facilities: [
      "24 hour electricity",
      "24 hr water supply",
      "Market in 5 min walking distance",
      "24hr security",
      "Drinking water supply"
    ],
    rating: 4.5,
    reviews: 8,
    gallery: [IMGS.studyDorm, IMGS.campusPanorama, IMGS.campusStreet],
    agentName: "Contact",
    agentPhone: `+${import.meta.env.VITE_AGENT_PHONE}`
  },
  {
    id: "room-3",
    title: "Inside Campus Shared Suite",
    description: "Double sharing room inside the secure campus area. Comes with separate study desks, wardrobe space, and dynamic roommate matching. Clean, daily hygienic meals are served at the hostel dining hall.",
    image: IMGS.girlsTwin,
    price: 5200,
    period: "month",
    location: "inside",
    type: "shareable",
    sharingCount: 2,
    plan: "with-food",
    facilities: [
      "24 hour electricity",
      "24 hr water supply",
      "Campus in 5 min walking distance",
      "24hr security",
      "Drinking water supply"
    ],
    rating: 4.6,
    reviews: 15,
    gallery: [IMGS.girlsTwin, IMGS.acTwinRoom, IMGS.campusEvening],
    agentName: "Contact",
    agentPhone: `+${import.meta.env.VITE_AGENT_PHONE}`
  },
  {
    id: "room-4",
    title: "Greenwood Avenue Shared Room",
    description: "Affordable and highly popular sharing room located in a peaceful residential pocket just outside the campus. Perfect for friends moving in together. Close to supermarkets, local diners, and public transport options.",
    image: IMGS.tripleRoom,
    price: 3200,
    period: "month",
    location: "outside",
    type: "shareable",
    sharingCount: 2,
    plan: "without-food",
    facilities: [
      "24 hr water supply",
      "Market in 5 min walking distance",
      "24hr security",
      "Drinking water supply"
    ],
    rating: 4.2,
    reviews: 6,
    gallery: [IMGS.tripleRoom, IMGS.campusPanorama, IMGS.campusStreet],
    agentName: "Contact",
    agentPhone: `+${import.meta.env.VITE_AGENT_PHONE}`
  },
  {
    id: "room-5",
    title: "Campus View Single Cozy",
    description: "A lovely single occupancy room on the upper levels inside the campus, offering views of the university fields. Electricity and water are available round the clock. Food is not included, but several campus cafeterias are steps away.",
    image: IMGS.girlsCozy,
    price: 5500,
    period: "month",
    location: "inside",
    type: "single",
    plan: "without-food",
    facilities: [
      "24 hour electricity",
      "24 hr water supply",
      "Campus in 5 min walking distance",
      "Drinking water supply"
    ],
    rating: 4.7,
    reviews: 9,
    gallery: [IMGS.girlsCozy, IMGS.campusEvening, IMGS.campusPanorama],
    agentName: "Contact",
    agentPhone: `+${import.meta.env.VITE_AGENT_PHONE}`
  },
  {
    id: "room-6",
    title: "Executive Luxury Stay Outside",
    description: "Luxurious single room in a modern building situated 5 mins outside the campus. Features high-speed Wi-Fi, premium housekeeping, laundry service, and 3 high-quality meals prepared daily by professional chefs.",
    image: IMGS.campusPanorama,
    price: 7000,
    period: "month",
    location: "outside",
    type: "single",
    plan: "with-food",
    facilities: [
      "24 hour electricity",
      "24 hr water supply",
      "Market in 5 min walking distance",
      "24hr security",
      "Drinking water supply"
    ],
    rating: 4.9,
    reviews: 18,
    gallery: [IMGS.campusPanorama, IMGS.acTwinRoom, IMGS.campusStreet],
    agentName: "Contact",
    agentPhone: `+${import.meta.env.VITE_AGENT_PHONE}`
  },
  {
    id: "room-7",
    title: "Campus Premium Shared Deluxe",
    description: "Fully furnished 2-sharing deluxe room located in the premium block inside the campus. Features air conditioning (optional), high-quality beds, study lamps, and premium drinking water supply. Meal service not included.",
    image: IMGS.acTwinRoom,
    price: 4200,
    period: "month",
    location: "inside",
    type: "shareable",
    sharingCount: 2,
    plan: "without-food",
    facilities: [
      "24 hour electricity",
      "24 hr water supply",
      "Campus in 5 min walking distance",
      "24hr security",
      "Drinking water supply"
    ],
    rating: 4.4,
    reviews: 11,
    gallery: [IMGS.acTwinRoom, IMGS.girlsTwin, IMGS.campusEvening],
    agentName: "Contact",
    agentPhone: `+${import.meta.env.VITE_AGENT_PHONE}`
  },
  {
    id: "room-8",
    title: "Campus Edge Dining Shareable",
    description: "Shared room located on the immediate perimeter of the campus boundary. Features all-inclusive electricity, water, and top-tier security. The plan includes breakfast, lunch, and dinner options at the ground floor diner.",
    image: IMGS.campusEvening,
    price: 5800,
    period: "month",
    location: "outside",
    type: "shareable",
    sharingCount: 3,
    plan: "with-food",
    facilities: [
      "24 hour electricity",
      "24 hr water supply",
      "Campus in 5 min walking distance",
      "Market in 5 min walking distance",
      "24hr security",
      "Drinking water supply"
    ],
    rating: 4.6,
    reviews: 14,
    gallery: [IMGS.campusEvening, IMGS.campusStreet, IMGS.studyDorm],
    agentName: "Contact",
    agentPhone: `+${import.meta.env.VITE_AGENT_PHONE}`
  }
];
