import { AcademyLocation } from "@/types";

export const ACADEMY_LOCATIONS: AcademyLocation[] = [
  {
    id: "thiruverkadu",
    name: "Thiruverkadu Center (Main Academy)",
    area: "Thiruverkadu, West Chennai",
    address: "349C+564, Karpagambal Nagar, Thambusamy Nagar, Thiruverkadu, Tamil Nadu 600077",
    plusCode: "349C+564 Thiruverkadu",
    phoneNumbers: ["+91 95001 61690", "+91 73391 11690"],
    email: "javssportsacademy@gmail.com",
    timing: "Customised coaching schedules & regular training batches",
    facilities: [
      "Structured coaching programmes across sports disciplines",
      "Age-appropriate development (Early Years Movement & Sports Development)",
      "Sports science & performance development (Fitness assessments, speed & agility)",
      "Safe and professionally guided training environment"
    ],
    mapEmbedOrDirectionsUrl: "https://maps.google.com/?q=349C%2B564+Karpagambal+Nagar+Thambusamy+Nagar+Thiruverkadu+Tamil+Nadu+600077",
    navSubtitle: "Karpagambal Nagar — Cricket nets, turf pitches & track",
    badge: "Main Campus"
  },
  {
    id: "iyyappanthangal",
    name: "Prestige Bella Vista (Cricket Sessions)",
    area: "Iyyappanthangal, Chennai",
    address: "Prestige Bella Vista, Mount Poonamallee Rd, Iyyappanthangal, Chennai, Tamil Nadu 600056",
    plusCode: "Near Porur Junction",
    phoneNumbers: ["+91 95001 61690", "+91 73391 11690"],
    email: "javssportsacademy@gmail.com",
    timing: "Cricket Sessions (Weekday Evenings & Weekend Batches)",
    facilities: [
      "Dedicated Cricket coaching sessions (batting, bowling, fielding, wicketkeeping)",
      "Structured coaching tailored to participant age, ability, and skill level",
      "On-campus doorstep cricket training for residential community participants",
      "Safe training environments and responsible coaching practices"
    ],
    mapEmbedOrDirectionsUrl: "https://maps.google.com/?q=Prestige+Bella+Vista+Mount+Poonamallee+Rd+Iyyappanthangal+Chennai+Tamil+Nadu+600056",
    navSubtitle: "Iyyappanthangal / Porur — Cricket nets, batting & bowling sessions",
    badge: "Cricket Sessions"
  },
  {
    id: "avadi",
    name: "Avadi (Fitness Session)",
    area: "Avadi, Chennai",
    address: "Avadi, Chennai, Tamil Nadu",
    plusCode: "Avadi, Chennai",
    phoneNumbers: ["+91 95001 61690", "+91 73391 11690"],
    email: "javssportsacademy@gmail.com",
    timing: "Morning: 5:45 AM - 7:00 AM",
    facilities: [
      "Dedicated morning fitness sessions",
      "Movement development & physical conditioning",
      "Strength, speed, agility and endurance training",
      "Programmes supporting active living and healthy habits"
    ],
    mapEmbedOrDirectionsUrl: "https://maps.google.com/?q=Avadi+Chennai+Tamil+Nadu",
    navSubtitle: "Avadi — Morning 5:45 AM to 7:00 AM athletic conditioning",
    badge: "Morning Fitness"
  },
  {
    id: "thiruverkadu-silambam-karate",
    name: "Silambam & Karate Session (Thiruverkadu)",
    area: "Thiruverkadu, West Chennai",
    address: "349C+564, Karpagambal Nagar, Thambusamy Nagar, Thiruverkadu, Tamil Nadu 600077",
    plusCode: "349C+564 Thiruverkadu",
    phoneNumbers: ["+91 83448 19713", "+91 95001 61690"],
    email: "javssportsacademy@gmail.com",
    timing: "Monday & Thursday: 5:30 PM to 7:00 PM",
    facilities: [
      "Traditional Porkalai Silambam weapon & footwork mastery (7th Level instruction)",
      "Karate foundational stances, kata, sparring & practical self-defence (4th Dan Black Belt)",
      "Strength, stamina, physical conditioning and reflex agility development",
      "Confidence, focus, mental resilience and self-discipline building"
    ],
    mapEmbedOrDirectionsUrl: "https://maps.google.com/?q=349C%2B564+Karpagambal+Nagar+Thambusamy+Nagar+Thiruverkadu+Tamil+Nadu+600077",
    navSubtitle: "Thiruverkadu — Mon & Thu 5:30 PM to 7:00 PM martial arts",
    badge: "Silambam & Karate",
    instructor: {
      name: "Master Prasanth, B.A.",
      credentials: "4th Dan Black Belt in Karate | 7th Level Porkalai Silambam",
      phone: "+91 83448 19713",
      rawPhone: "918344819713",
      quote: "Silambam & Karate build strength, confidence and self-discipline.",
      ctaText: "To join Silambam & Karate, call Master Prasanth",
      imageSrc: "/images/master-prasanth.jpg",
      imageAlt: "Master Prasanth, B.A. - 4th Dan Black Belt in Karate and 7th Level Porkalai Silambam"
    }
  }
];

export const ACADEMY_LOCATIONS_COUNT = ACADEMY_LOCATIONS.length;
export const ACADEMY_LOCATIONS_SUMMARY = "Thiruverkadu (Main Academy & Silambam/Karate), Prestige Bella Vista & Avadi";
export const ACADEMY_LOCATIONS_HEADING = "Our Training Locations & Fitness Hubs in Chennai";
export const ACADEMY_LOCATIONS_SUBTITLE = "Visit our training centers in Thiruverkadu (Main Academy & Silambam/Karate), Prestige Bella Vista (Cricket Sessions in Iyyappanthangal), and Avadi, or reach out directly to our coaching team on WhatsApp.";

export const LOCATIONS_PREVIEW_BADGE = "Training Centers";
export const LOCATIONS_PREVIEW_HEADING = "Where Champions Train in Chennai";
export const LOCATIONS_PREVIEW_SUBTITLE = "Premier training centers, sports sessions and fitness hubs across Chennai equipped with professional coaching facilities, turf nets, martial arts grounds, and athletic conditioning.";

export const ACADEMY_TRAINING_SCHEDULE_LABEL = "Training Schedules";
export const ACADEMY_TRAINING_SCHEDULE_TITLE = "Flexible Coaching Batches";
export const ACADEMY_TRAINING_SCHEDULE_SUBTEXT = "Morning & evening sessions planned by age & discipline";

export const INSTRUCTOR_SECTION_TITLE = "Lead Instructor & Direct Admission";
export const CALL_INSTRUCTOR_LABEL = "Call";
export const WHATSAPP_INSTRUCTOR_LABEL = "WhatsApp";
export const SILAMBAM_KARATE_SPORT_NAME = "Silambam & Karate";
export const FITNESS_CONDITIONING_SPORT_NAME = "Fitness & Conditioning";
