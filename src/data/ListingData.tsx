interface DataType {
  id: number;
  page: string;
  thumb: string;

  tag?: string;
  featured?: string;
  recommended?: string;

  // Common listing info
  title: string;
  subtitle?: string;
  location?: string;

  // Time / duration
  time?: string;
  time1?: string;
  duration?: string;
  route?: string;
  reportingTime?: string;

  // Audience & notes
  guest?: string;
  bestFor?: string;
  note?: string;

  // Extra details
  highlights?: string;
  inclusions?: string;
  packages?: string;
  discount?: string;

  // Pricing (for single-price listings)
  price?: number;          // ✅ optional
  delete_price?: number;
  price_label?: string;

  // Combo pricing (for Water Sports, etc.)
  combos?: {
    name: string;
    price: number;
    pricecombos:number;
    price_label: string;
    discount?: string;
    inclusions: string;
  }[];                     // ✅ ARRAY FIX

  // Reviews
  review: number;
  total_review?: string;
  review_count?: string;

  // Other
  country?: string;
  category?: string;

  gold_price?: number;
}


   

const listing_data: DataType[] = [
   {
      id: 1,
      page: "home_1",
      thumb: "/assets/img/listing/su/listing-1.jpg",
      tag: "Featured",
      time: "7 Days",
      guest: "12 Guests",
      title: "Two Hour Walking Tour great of Manhattan jeihcen",
      location: "New York City, USA",
      price: 320,
      review: 4.5,
      total_review: "(02 Reviews)"
   },
   {
      id: 2,
      page: "home_1",
      thumb: "/assets/img/listing/su/listing-2.png",
      time: "7 Days",
      guest: "12 Guests",
      title: "When you visit the Eternal Dubai City",
      location: "New York City, USA",
      price: 220,
      review: 4.5,
      total_review: "(02 Reviews)"
   },
   {
      id: 3,
      page: "home_1",
      thumb: "/assets/img/listing/su/listing-3.jpg",
      tag: "Featured",
      time: "7 Days",
      guest: "12 Guests",
      title: "Vatican Museums, Sistine Chapel Skip the Line",
      location: "New York City, USA",
      price: 420,
      review: 4.5,
      total_review: "(02 Reviews)"
   },
   {
      id: 4,
      page: "home_1",
      thumb: "/assets/img/listing/su/listing-4.jpg",
      time: "7 Days",
      guest: "12 Guests",
      title: "Vatican Museums, Sistine Chapel Skip the Line",
      location: "New York City, USA",
      price: 320,
      review: 4.5,
      total_review: "(02 Reviews)"
   },
   {
      id: 5,
      page: "home_1",
      thumb: "/assets/img/listing/su/primw.jpg",
      tag: "Featured",
      time: "7 Days",
      guest: "12 Guests",
      title: "Day Oahu Tour Honolulu Pearl Harbor, & Diamond",
      location: "New York City, USA",
      price: 120,
      review: 4.5,
      total_review: "(02 Reviews)"
   },
   {
      id: 6,
      page: "home_1",
      thumb: "/assets/img/listing/su/listing-6.jpg",
      tag: "Featured",
      time: "7 Days",
      guest: "12 Guests",
      title: "Vatican Museums, Sistine Chapel Skip the Line",
      location: "New York City, USA",
      price: 220,
      review: 4.5,
      total_review: "(02 Reviews)"
   },

   // home_3

 
  
  {
    id: 1,
    page: "home_3",
    thumb: "/assets/img/listing/listing-1.jpg",
    tag: "Most Popular",
    title: "Lunch Cruise with Coral Viewing",
    duration: "4 hours (10:30 AM – 2:30 PM)",
    route: "Havelock Harbour to Turtle Island",
    bestFor: "Families, daytime explorers",
    price: 3500,
    price_label: "/Person",
    review: 0,
    gold_price: 6666,
  },

  {
    id: 2,
    page: "home_3",
    thumb: "/assets/img/listing/1-p.jpg",
    tag: "Party Cruise",
    title: "Dinner Cruise Party",
    duration: "2.5 hours (7:30 PM – 10:00 PM)",
    location: "Havelock Harbour",
    bestFor: "Groups, couples, party lovers",
    reportingTime: "Reporting time: 7:15 PM | Sailing at 7:30 PM",
    price: 3500,
    price_label: "/Person",
    review: 0,
  },

  {
    id: 3,
    page: "home_3",
    thumb: "/assets/img/listing/2-p.jpg",
    tag: "Sunset Special",
    title: "Sunset Party Cruise",
    duration: "2 hours (4:15 PM – 6:30 PM)",
    location: "Havelock Island",
    bestFor: "Friends, sunset lovers, light celebrations",
    reportingTime: "Reporting time: 4:00 PM | Sailing at 4:15 PM",
    note: "Alcohol available for purchase after 6:00 PM as per island rules",
    price: 2500,
    price_label: "/Person",
    review: 0,
  },

  {
    id: 4,
    page: "home_3",
    thumb: "/assets/img/listing/listing-4.jpg",
    tag: "True Value",
    title: "Sunset + Dinner Combo Cruise",
    duration: "6 hours (4:15 PM – 10:00 PM)",
    bestFor: "Full evening experience seekers",
    reportingTime: "Reporting time: 4:00 PM | Sailing at 4:15 PM",
    highlights:
      "Harbour cruising with lighthouse views | 1 more complimentary drinks per person",
    inclusions:
      "Live DJ and dance floor | One complimentary drink per person | Veg and non-veg buffet dinner | Pickup & drop from hotel (shared) | Professional photography & videography",
    price: 4999,
    price_label: "/Person",
    review: 0,
    note: "Harbour cruising with lighthouse views | 1 more complimentary drinks per person Live DJ and dance floor | One complimentary drink per person | Veg and non-veg buffet dinner |Pickup & drop from hotel (shared)| Professional photography & videography",
  },

  {
    id: 5,
    page: "home_3",
    thumb: "/assets/img/listing/candle.png",
    tag: "Romantic",
    title: "Candlelight Dinner Cruise",
    subtitle: "Romantic Private Experience",
    duration: "2.5 hours (7:30 PM – 10:00 PM)",
    location: "Havelock Harbour",
    bestFor: "Honeymoons, anniversaries, proposals",
    packages:
      "Silver – ₹9,000 per couple | Gold – ₹12,000 per couple (Highly recommended) | Platinum – ₹15,000 per couple",
    price: 9000,
    price_label: "/Couple",
    review: 0,
  },

  {
  id: 6,
  page: "home_3",
  thumb: "/assets/img/listing/listing-2.png",

  tag: "Water Sports",
  title: "Elephant Beach Water Sports Combos",
  review: 0,

  combos: [
    {
      name: "Silver Combo",
       price: 0,
      pricecombos: 4499,
      price_label: "/Person",
      discount: "(Discounted from ₹6,100)",
      inclusions:
        "Semi-submarine cruise to Elephant Beach, Buffet lunch, Coral viewing, Jet Ski, Banana Ride",
    },
    {
      name: "Gold Combo",
      price: 7499,
      pricecombos: 7499,
      price_label: "/Person",
      discount: "(Discounted from ₹9,600)",
      inclusions:
        "Silver combo + Parasailing",
    },
   ]
}








   // home_5

   
];

export default listing_data;