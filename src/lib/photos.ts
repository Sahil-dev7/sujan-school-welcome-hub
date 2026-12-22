/**
 * Real photographs of The Sujan Public H.S. School, taken from the school's public
 * Facebook page. `position` is the CSS object-position used when a photo is cropped.
 *
 * No real photos exist yet for classrooms, laboratories, library, computer lab,
 * playground/sports or pre-primary — those spots show a "photo to be added" panel.
 */
export type Photo = { src: string; alt: string; category: string; position?: string };

const PHOTO_LIST = {
  campus: { src: "/assets/morning-prayer-building.jpg", alt: "Students at morning prayer in front of the school building", category: "Campus", position: "50% 62%" },
  building: { src: "/assets/school-building.jpg", alt: "The school building with The Sujan Public H.S. School name board", category: "Campus", position: "50% 35%" },
  entrance: { src: "/assets/students-at-entrance.jpg", alt: "Students and staff gathered at the main entrance of the school", category: "Campus" },
  seniors: { src: "/assets/senior-students-entrance.jpg", alt: "Senior students with their certificates at the school entrance", category: "Student Life", position: "50% 70%" },
  drill: { src: "/assets/assembly-drill.jpg", alt: "Students in uniform taking part in morning assembly exercises outside the school building", category: "Sports", position: "50% 70%" },
  flag: { src: "/assets/flag-hoisting.jpg", alt: "Flag hoisting ceremony at the school entrance", category: "Events" },
  flagCeremony: { src: "/assets/flag-ceremony.jpg", alt: "Guests and staff at the school flag ceremony", category: "Events" },
  prayerHall: { src: "/assets/prayer-hall-gathering.jpg", alt: "Students seated in the school hall during a special gathering", category: "Student Life" },
  hallStage: { src: "/assets/assembly-hall-stage.jpg", alt: "The school's assembly hall and stage", category: "Campus" },
  annualDance: { src: "/assets/annual-function-dance.jpg", alt: "Students performing a dance at the Annual Function", category: "Culture" },
  juniorDance: { src: "/assets/junior-dance.jpg", alt: "Junior students performing a dance on stage at the Annual Function", category: "Culture" },
  drama: { src: "/assets/stage-drama.jpg", alt: "Students performing a play in costume at the Annual Function", category: "Culture" },
  folk: { src: "/assets/folk-performance.jpg", alt: "Students in traditional dress performing at the Annual Function", category: "Culture" },
  classical: { src: "/assets/classical-dance.jpg", alt: "A student performing a classical dance on stage", category: "Culture" },
  groupDance: { src: "/assets/group-dance.jpg", alt: "Students performing a group dance in colourful costumes", category: "Culture" },
  prizeStage: { src: "/assets/prize-winners-stage.jpg", alt: "Students in uniform holding certificates on the school stage", category: "Achievements", position: "50% 40%" },
  winners: { src: "/assets/certificate-winners.jpg", alt: "Prize winners with their certificates at the Annual Function", category: "Achievements" },
  award: { src: "/assets/award-ceremony.jpg", alt: "A young student receiving an award from guests at the Annual Function", category: "Achievements" },
  certificate: { src: "/assets/student-certificate.jpg", alt: "A student receiving a certificate in the school hall", category: "Achievements" },
  felicitation: { src: "/assets/student-felicitation.jpg", alt: "A student being felicitated in the school hall", category: "Achievements" },
  recognition: { src: "/assets/student-recognition.jpg", alt: "A student being recognised in front of the school community", category: "Achievements" },
  staff: { src: "/assets/teaching-staff.jpg", alt: "Teaching staff of the school at the Annual Function", category: "Teachers" },
  staffWide: { src: "/assets/staff-annual-function.jpg", alt: "School staff together on the Annual Function stage", category: "Teachers" },
  staffStage: { src: "/assets/staff-celebration.jpg", alt: "Teachers and staff on stage at a school celebration", category: "Teachers", position: "50% 30%" },
  family: { src: "/assets/school-family.jpg", alt: "Teachers and students together in the school courtyard", category: "Teachers" },
  podium: { src: "/assets/address-at-podium.jpg", alt: "Addressing students from the school podium", category: "Events", position: "50% 40%" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTO_LIST;

export const PHOTOS: Record<PhotoKey, Photo> = PHOTO_LIST;

export const GALLERY_ORDER: PhotoKey[] = [
  "campus",
  "annualDance",
  "prizeStage",
  "building",
  "classical",
  "winners",
  "drill",
  "drama",
  "staff",
  "entrance",
  "juniorDance",
  "award",
  "flag",
  "folk",
  "prayerHall",
  "certificate",
  "groupDance",
  "family",
  "seniors",
  "hallStage",
  "staffWide",
  "felicitation",
  "flagCeremony",
  "recognition",
  "staffStage",
  "podium",
];
