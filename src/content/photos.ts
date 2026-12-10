import classroom from "../assets/photos/edu-classroom.webp";
import students from "../assets/photos/edu-students.webp";
import teacher from "../assets/photos/edu-teacher.webp";
import advice from "../assets/photos/imm-advice.webp";
import airport from "../assets/photos/imm-airport.webp";
import gate from "../assets/photos/imm-gate.webp";
import passport from "../assets/photos/imm-passport.webp";
import examHall from "../assets/photos/exam-hall.webp";
import examOfficers from "../assets/photos/exam-officers.webp";
import examPhysical from "../assets/photos/exam-physical.webp";
import examRailway from "../assets/photos/exam-railway.webp";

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
  airport: {
    src: airport,
    width: 1280,
    height: 960,
    alt: "Passengers walking through the departures hall at Delhi airport",
    caption: "Departures, Delhi. The last mile of a visa file happens at an airport desk.",
    title: "Welcome Area, Delhi T3 Departure",
    author: "Ramesh NG",
    licence: "CC BY-SA 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    source: commons("Welcome Area Delhi T3 Departure IGI Airport.jpg"),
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
    licenceUrl: "https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf",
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
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
