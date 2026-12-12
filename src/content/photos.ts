import classroom from "../assets/photos/edu-classroom.webp";
import students from "../assets/photos/edu-students.webp";
import teacher from "../assets/photos/edu-teacher.webp";
import university from "../assets/photos/edu-university.webp";
import studyAbroad from "../assets/photos/edu-study-abroad.webp";
import advice from "../assets/photos/imm-advice.webp";
import flight from "../assets/photos/imm-flight.webp";
import familyBeach from "../assets/photos/imm-family.webp";
import gate from "../assets/photos/imm-gate.webp";
import passport from "../assets/photos/imm-passport.webp";
import examHall from "../assets/photos/exam-hall.webp";
import examOfficers from "../assets/photos/exam-officers.webp";
import examPhysical from "../assets/photos/exam-physical.webp";
import examRailway from "../assets/photos/exam-railway.webp";
import frankfurt from "../assets/photos/dest-frankfurt.webp";
import london from "../assets/photos/dest-london.webp";
import sydney from "../assets/photos/dest-sydney.webp";
import toronto from "../assets/photos/dest-toronto.webp";
import graduation from "../assets/photos/gal-graduation.webp";
import lab from "../assets/photos/gal-lab.webp";
import lecture from "../assets/photos/gal-lecture.webp";
import library from "../assets/photos/gal-library.webp";
import seminar from "../assets/photos/gal-seminar.webp";
import study from "../assets/photos/gal-study.webp";
import contactDesk from "../assets/photos/contact-desk.webp";
import galAirport from "../assets/photos/gal-airport.webp";
import galCampus from "../assets/photos/gal-campus.webp";
import galHostel from "../assets/photos/gal-hostel.webp";
import galMentor from "../assets/photos/gal-mentor.webp";
import galProcession from "../assets/photos/gal-procession.webp";
import galSchoolkids from "../assets/photos/gal-schoolkids.webp";
import homeCampus from "../assets/photos/home-campus.webp";
import homeCaps from "../assets/photos/home-caps.webp";
import homeCivic from "../assets/photos/home-civic.webp";
import homeCorridor from "../assets/photos/home-corridor.webp";
import homeCounsel from "../assets/photos/home-counsel.webp";
import homeDesk from "../assets/photos/home-desk.webp";
import homeShelves from "../assets/photos/home-shelves.webp";
import homeStacks from "../assets/photos/home-stacks.webp";

export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Credit details — published beside the image or in the page credits. */
  title: string;
  author: string;
  licence: string;
  licenceUrl: string;
  source: string;
};

const commons = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file).replace(/%20/g, "_")}`;

/* Photographs are bundled locally and credited under their own licences.
   Kept short so a caption reads in one line on a phone. */

export const photos = {
  classroom: {
    src: classroom,
    width: 1500,
    height: 1126,
    alt: "Students seated at desks in a classroom while a teacher stands at the board",
    caption: "A classroom in East Sikkim. School years are where the next decade of options is set.",
    title: "Classroom in East Sikkim",
    author: "dhillan chandramowli",
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: commons("Classroom in East Sikkim, India (3848315549).jpg"),
  },
  teacher: {
    src: teacher,
    width: 1000,
    height: 750,
    alt: "A teacher explaining a lesson to a group of students in a training room",
    caption: "Teaching, not dictation. The same standard we look for in a classroom.",
    title: "Teacher training in Naura",
    author: "Elhegamohamed",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Teacher training in Naura.jpg"),
  },
  university: {
    src: university,
    width: 1500,
    height: 1129,
    alt: "A university campus building lit at dusk behind trees",
    caption: "A campus at dusk. Recognition is checked before a name reaches the shortlist.",
    title: "Tokai University Isehara campus",
    author: "Mzaki",
    licence: "CC0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: commons("Tokai University Isehara Campus Building No. 2.jpg"),
  },
  studyAbroad: {
    src: studyAbroad,
    width: 1500,
    height: 1000,
    alt: "Students working at long desks in a university library",
    caption: "A university reading room. Reading lists and coursework start on day one.",
    title: "Students studying in a university library",
    author: "Gary Todd",
    licence: "CC0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: commons("Sias Library - Students Studying 2017.jpg"),
  },
  students: {
    src: students,
    width: 1000,
    height: 750,
    alt: "A group of school students standing together outside their classroom",
    caption: "Student groups. Small cohorts, one advisor per file.",
    title: "Tamil Nadu school kids",
    author: "McKay Savage",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: commons("Tamil Nadu school kids.jpg"),
  },
  passport: {
    src: passport,
    width: 1000,
    height: 666,
    alt: "A passport resting on a desk beside travel documents and a pen",
    caption: "The file is the application. Every page is read.",
    title: "Passport Table",
    author: "Kristin Hardwick",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://stocksnap.io/photo/passport-table-VZTYVVUYZB",
  },
  flight: {
    src: flight,
    width: 1600,
    height: 1067,
    alt: "A passenger aircraft climbing through a clear blue sky",
    caption: "Departures. The visa file is finished before the flight is booked.",
    title: "Flying airplane in the sky",
    author: "BhuyanBhaskar",
    licence: "CC BY 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
    source: commons("Flying Airplane in the Sky.jpg"),
  },
  familyBeach: {
    src: familyBeach,
    width: 1280,
    height: 853,
    alt: "A family sitting together on a beach during a holiday",
    caption: "A family holiday. Visitor and family files are judged on ties at home as much as plans abroad.",
    title: "Family on a beach holiday",
    author: "Ltlbean",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Family Beach pic.jpg"),
  },
  advice: {
    src: advice,
    width: 1000,
    height: 666,
    alt: "An advisor and an applicant talking across a table with documents",
    caption: "Counselling is a conversation with a paper trail, not a sales pitch.",
    title: "Team Meeting",
    author: "Startup Stock Photos",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://stocksnap.io/photo/team-meeting-VQXYE2ZEHC",
  },
  gate: {
    src: gate,
    width: 1000,
    height: 668,
    alt: "An airport gate sign and seating area before boarding",
    caption: "Gates close on a timetable. Deadlines in a file close earlier.",
    title: "Airport Gate",
    author: "Pro Image Photography",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://stocksnap.io/photo/airport-gate-VMT8H7IHT9",
  },
  examHall: {
    src: examHall,
    width: 1280,
    height: 960,
    alt: "Candidates seated in rows at desks writing an entrance examination",
    caption: "An entrance examination in Howrah. Three hours that reward a year of rhythm.",
    title: "West Bengal Joint Entrance Examination, Howrah 2011",
    author: "Biswarup Ganguly",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
    source: commons("West Bengal Joint Entrance Examination - Howrah 2011-05-22 00277.jpg"),
  },
  physical: {
    src: examPhysical,
    width: 1000,
    height: 664,
    alt: "Soldiers standing in formation during a joint physical training exercise",
    caption: "Physical standards are part of the syllabus for defence and police posts.",
    title: "Yudh Abhyas 2010 opening ceremony",
    author: "U.S. Army",
    licence: "Public domain",
    licenceUrl: "https://commons.wikimedia.org/wiki/Commons:Copyright_tags#Public_domain",
    source: commons(
      "Soldiers of U.S. Army Alaska and the Indian Army stand in formation during the Yudh Abhyas 2010 opening ceremony.jpg",
    ),
  },
  officers: {
    src: examOfficers,
    width: 1000,
    height: 524,
    alt: "Officers on parade at a police academy passing out ceremony",
    caption: "A passing out parade. The interview and medical stages decide as much as the written paper.",
    title: "IPS Passing Out Parade, Hyderabad 2017",
    author: "Ministry of Home Affairs",
    licence: "GODL-India",
    licenceUrl: "https://commons.wikimedia.org/wiki/Template:GODL-India",
    source: commons(
      "The Union Home Minister, Shri Rajnath Singh addressing at the Passing Out Parade of IPS Probationers, at Sardar Vallabhbhai Patel National Police Academy, in Hyderabad on October 30, 2017.jpg",
    ),
  },
  railway: {
    src: examRailway,
    width: 1500,
    height: 1000,
    alt: "A commuter railway platform with a train arriving alongside passengers",
    caption: "Railway recruitment runs on its own calendar. Batch planning follows it.",
    title: "Mandaveli Railway Station, Chennai",
    author: "David Brossard",
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: commons("Platform - Mandaveli Commuter Railway Station - Chennai, India (6090402229).jpg"),
  },
  lecture: {
    src: lecture,
    width: 1200,
    height: 798,
    alt: "A speaker addressing a full lecture hall from the stage",
    caption: "A lecture at the Indian Institute of Science, Bengaluru.",
    title: "Wikipedia lecture, Bhaskaracharya Hall",
    author: "Biswarup Ganguly",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
    source: commons("Ayan Choudhury - Wikipedia Lecture - Bhaskaracharya Hall - Indian Institute of Technology - Kharagpur - West Midnapore 2015-01-24 5029.JPG"),
  },
  lab: {
    src: lab,
    width: 1200,
    height: 540,
    alt: "Rows of desktop computers in a college computer laboratory",
    caption: "A computer laboratory. Digital access matters more each admission cycle.",
    title: "Computer lab at VGDC",
    author: "A Anesh",
    licence: "CC0 1.0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: commons("Computer lab at vgdc.jpg"),
  },
  library: {
    src: library,
    width: 1200,
    height: 800,
    alt: "A long reading room with readers seated at tables under high ceilings",
    caption: "The reading room at Rammohun Library. Reading rooms still do the work.",
    title: "Rammohun Library reading room",
    author: "Sumitsurai",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Rammohun Library and Free Reading Room - Main Reading Room (2).jpg"),
  },
  study: {
    src: study,
    width: 1200,
    height: 800,
    alt: "Students seated at long tables in a library reading hall",
    caption: "A reading hall in the weeks before an examination.",
    title: "Library reading hall",
    author: "Deepak Singhanwal",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Library reading hall.jpg"),
  },
  graduation: {
    src: graduation,
    width: 1200,
    height: 800,
    alt: "Graduates in gowns celebrating at a convocation ceremony",
    caption: "Convocation day. One file closes and the next stage begins.",
    title: "Himalayan University convocation",
    author: "Pancyadams",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Students Celebrate Himalayan University Convocation.jpg"),
  },
  seminar: {
    src: seminar,
    width: 1200,
    height: 796,
    alt: "An audience seated at a seminar, listening to a speaker",
    caption: "A seminar in session. Parents get the same briefing before a file opens.",
    title: "Seminar audience",
    author: "Biswarup Ganguly",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
    source: commons("Audience - Saroj Ghose Address - Strategic Transformations - Museums in 21st Century - International Conference and Seminar - Kolkata 2014-02-14 3017.JPG"),
  },
  toronto: {
    src: toronto,
    width: 1200,
    height: 750,
    alt: "The Toronto skyline seen across the harbour",
    caption: "Toronto, Ontario",
    title: "Toronto skyline",
    author: "Martin St-Amant",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: commons("122 - Toronto - Septembre 2009.jpg"),
  },
  london: {
    src: london,
    width: 1100,
    height: 540,
    alt: "The London skyline along the Thames, seen from Waterloo Bridge",
    caption: "London, England",
    title: "London skyline from Waterloo Bridge",
    author: "Diliff",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: commons("London Skyline from Waterloo Bridge, London, UK - Diliff.jpg"),
  },
  sydney: {
    src: sydney,
    width: 1100,
    height: 434,
    alt: "The Sydney Opera House and Harbour Bridge at dusk",
    caption: "Sydney, New South Wales",
    title: "Sydney Opera House and Harbour Bridge",
    author: "Benh Lieu Song",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Sydney Opera House and Harbour Bridge Dusk (3) 2019-06-21.jpg"),
  },
  frankfurt: {
    src: frankfurt,
    width: 1100,
    height: 484,
    alt: "The Frankfurt skyline seen across the rooftops of the old town",
    caption: "Frankfurt, Hesse",
    title: "Frankfurt skyline",
    author: "Jörg Braukmann",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Blick vom Kaiserdom über Frankfurt zur Skyline.jpg"),
  },
  homeCampus: {
    src: homeCampus,
    width: 1400,
    height: 700,
    alt: "The Vikramshila building at an Indian Institute of Technology campus, with lawns and a tree in front",
    caption: "A campus morning at IIT Kharagpur.",
    title: "Vikramshila Building, IIT Kharagpur",
    author: "Biswarup Ganguly",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
    source: commons("Vikramshila Building - Srinivasa Ramanujan Complex - Indian Institute of Technology - Kharagpur - West Midnapore 2015-01-24 5062.JPG"),
  },
  homeCaps: {
    src: homeCaps,
    width: 1400,
    height: 910,
    alt: "Graduates in gowns throwing their caps into the air at a ceremony",
    caption: "The day the file closes.",
    title: "MBA graduation ceremony",
    author: "Sbmt",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    source: commons("MBA graduation ceremony, June 2008.JPG"),
  },
  homeCivic: {
    src: homeCivic,
    width: 1400,
    height: 1050,
    alt: "The Indian Parliament building in New Delhi lit up at night",
    caption: "Public service, from the ground up.",
    title: "Indian Parliament at night",
    author: "Sidheeq",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Indian Parliament Building, a night view.jpg"),
  },
  homeStacks: {
    src: homeStacks,
    width: 1200,
    height: 798,
    alt: "Rows of tall bookshelves in a public library reading room",
    caption: "Reference sections still decide results.",
    title: "Tokai City Central Library",
    author: "Asturio Cantabrio",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Tokai City Central Library bookshelves ac (2).jpg"),
  },
  homeShelves: {
    src: homeShelves,
    width: 1200,
    height: 900,
    alt: "Shelves lined with books in a university library",
    caption: "The quietest room in the building.",
    title: "Bookshelves, Suzzallo Library",
    author: "Guywelch2000",
    licence: "CC BY 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
    source: commons("Bookshelves Suzzallo Allen Library University of Washington Seattle Washington.jpg"),
  },
  homeCounsel: {
    src: homeCounsel,
    width: 900,
    height: 600,
    alt: "A teacher sitting beside a child to help with classwork",
    caption: "One to one is how a weak subject is fixed.",
    title: "A teacher helping a student",
    author: "DFID",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: commons("A Lebanese teacher lends a hand to Syrian children in Zaatari, Jordan. (15682610544).jpg"),
  },
  homeCorridor: {
    src: homeCorridor,
    width: 900,
    height: 600,
    alt: "Students walking and talking in a college corridor during a break",
    caption: "Between two lectures.",
    title: "Students in a college corridor",
    author: "Nazareth College",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: commons("Midnight Breakfast 2015 (17276023276).jpg"),
  },
  homeDesk: {
    src: homeDesk,
    width: 900,
    height: 600,
    alt: "A notebook, pens and reading glasses laid out on a wooden desk",
    caption: "The desk at eleven at night.",
    title: "Desk with notebook and pens",
    author: "Shixart1985",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: commons("Desk with notebook pens and glasses.jpg"),
  },
  desk: {
    src: contactDesk,
    width: 1000,
    height: 666,
    alt: "A quiet reception desk with chairs and a side table",
    caption: "The front desk at the academy. Appointments, not queues.",
    title: "Reception desks",
    author: "Basile Morin",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Reception desks of Amantaka luxury Resort & Hotel in Luang Prabang Laos.jpg"),
  },
  schoolkids: {
    src: galSchoolkids,
    width: 1000,
    height: 528,
    alt: "School students seated in rows at a digital learning event in New Delhi",
    caption: "Students at a digital learning launch, New Delhi.",
    title: "Students at a digital learning event",
    author: "Vice President's Secretariat",
    licence: "GODL-India",
    licenceUrl: "https://commons.wikimedia.org/wiki/Template:GODL-India",
    source: commons("M. Venkaiah Naidu with the Students at an event to launch 100 Digital Learning Centres.jpg"),
  },
  mentor: {
    src: galMentor,
    width: 1000,
    height: 750,
    alt: "A professor working with research students in a plant ecology laboratory",
    caption: "A supervisor and research students in the lab.",
    title: "Plant Ecology Lab",
    author: "Ambujmishra89",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Prof Satish Chandra Garkoti with his students in his Plant Ecology Lab.jpg"),
  },
  jnu: {
    src: galCampus,
    width: 1000,
    height: 750,
    alt: "A university campus building fronted by trees and a paved walkway",
    caption: "The Jawaharlal Nehru University campus.",
    title: "JNU campus",
    author: "The social view",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("JNU campus (24729).jpg"),
  },
  hostel: {
    src: galHostel,
    width: 1000,
    height: 368,
    alt: "A long heritage hostel building with arched verandas at Banaras Hindu University",
    caption: "Birla Hostel, Banaras Hindu University.",
    title: "Birla Hostel, BHU",
    author: "Kuber Patel, Rosehub",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: commons("Birla Hostel, BHU.jpg"),
  },
  procession: {
    src: galProcession,
    width: 1000,
    height: 664,
    alt: "Graduates in gowns and hoods processing through a hall at convocation",
    caption: "The academic procession at convocation.",
    title: "Convocation procession",
    author: "University of the Fraser Valley",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: commons("Convo UFV - June 14-12 (7397422632).jpg"),
  },
  terminal: {
    src: galAirport,
    width: 1000,
    height: 666,
    alt: "The check-in hall inside Terminal 3 at Indira Gandhi International Airport",
    caption: "Terminal 3, Indira Gandhi International Airport.",
    title: "Terminal 3 Interior, IGI Airport",
    author: "Biswarup Ganguly",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
    source: commons("Terminal 3 Interior - Indira Gandhi International Airport - New Delhi.jpg"),
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/**
 * Every photograph appears exactly once across the site. These sets are
 * page-scoped, never shared, so no image repeats between pages or between a
 * page's carousel and its own wall.
 */

/** Homepage carousel — the five scenes that carry the first screen. */
export const homeCarousel: PhotoKey[] = [
  "homeCampus",
  "homeCaps",
  "homeCivic",
  "homeStacks",
  "homeShelves",
];

/** Homepage strip, below the commitments section. */
export const homeStrip: PhotoKey[] = ["homeCounsel", "homeCorridor", "homeDesk"];

/** Gallery carousel — the four photographs that open the gallery. */
export const galleryCarousel: PhotoKey[] = ["library", "graduation", "lab", "lecture"];

/** Gallery wall, grouped so each row reads as one idea. */
export const galleryGroups: {
  key: string;
  label: string;
  title: string;
  accent: string;
  side: string;
  items: PhotoKey[];
}[] = [
  {
    key: "learning",
    label: "Teaching & learning",
    title: "Where the teaching",
    accent: "actually happens.",
    side: "Small batches, a teacher at the board, and students who are asked questions rather than read to.",
    items: [
      "classroom",
      "students",
      "teacher",
      "schoolkids",
      "mentor",
      "study",
      "seminar",
      "homeDesk",
    ],
  },
  {
    key: "campus",
    label: "Campus life",
    title: "Rooms built for",
    accent: "long hours.",
    side: "Hostels, lawns, reading halls and the front desk — the ordinary furniture of an academic year.",
    items: [
      "homeCampus",
      "homeStacks",
      "homeShelves",
      "homeCorridor",
      "homeCounsel",
      "jnu",
      "hostel",
      "desk",
    ],
  },
  {
    key: "journey",
    label: "The journey",
    title: "The journey, one",
    accent: "document at a time.",
    side: "Passports, departures and convocation days. The stages every applicant passes through.",
    items: ["procession", "terminal", "passport", "flight", "gate", "advice", "homeCaps"],
  },
  {
    key: "destinations",
    label: "Destinations",
    title: "The places our",
    accent: "students land.",
    side: "Four of the cities our applicants name most. Skylines are library images, like everything else on this page.",
    items: ["toronto", "london", "sydney", "frankfurt"],
  },
  {
    key: "exams",
    label: "Public service",
    title: "The hours before",
    accent: "the hall.",
    side: "Written papers, physical tests and the long preparation behind a government job.",
    items: ["examHall", "physical", "officers", "railway", "homeCivic"],
  },
];
