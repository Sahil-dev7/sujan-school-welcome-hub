import studentsAtEntrance from "@/assets/real/students-at-entrance.jpg";
import morningPrayerBuilding from "@/assets/real/morning-prayer-building.jpg";
import assemblyDrill from "@/assets/real/assembly-drill.jpg";
import flagHoisting from "@/assets/real/flag-hoisting.jpg";
import flagCeremony from "@/assets/real/flag-ceremony.jpg";
import schoolBuilding from "@/assets/real/school-building.jpg";
import seniorStudentsEntrance from "@/assets/real/senior-students-entrance.jpg";
import prayerHallGathering from "@/assets/real/prayer-hall-gathering.jpg";
import assemblyHallStage from "@/assets/real/assembly-hall-stage.jpg";
import annualFunctionDance from "@/assets/real/annual-function-dance.jpg";
import juniorDance from "@/assets/real/junior-dance.jpg";
import stageDrama from "@/assets/real/stage-drama.jpg";
import folkPerformance from "@/assets/real/folk-performance.jpg";
import classicalDance from "@/assets/real/classical-dance.jpg";
import groupDance from "@/assets/real/group-dance.jpg";
import prizeWinnersStage from "@/assets/real/prize-winners-stage.jpg";
import certificateWinners from "@/assets/real/certificate-winners.jpg";
import awardCeremony from "@/assets/real/award-ceremony.jpg";
import studentCertificate from "@/assets/real/student-certificate.jpg";
import studentFelicitation from "@/assets/real/student-felicitation.jpg";
import studentRecognition from "@/assets/real/student-recognition.jpg";
import teachingStaff from "@/assets/real/teaching-staff.jpg";
import staffAnnualFunction from "@/assets/real/staff-annual-function.jpg";
import staffCelebration from "@/assets/real/staff-celebration.jpg";
import schoolFamily from "@/assets/real/school-family.jpg";
import addressAtPodium from "@/assets/real/address-at-podium.jpg";

/**
 * Real photographs of The Sujan Public H.S. School, taken from the school's public
 * Facebook page. `position` is the CSS object-position used when a photo is cropped.
 *
 * No real photos exist yet for classrooms, laboratories, library, computer lab,
 * playground/sports or pre-primary — those spots show a "photo to be added" panel.
 */
export type Photo = { src: string; alt: string; category: string; position?: string };

const PHOTO_LIST = {
  campus: { src: morningPrayerBuilding, alt: "Students at morning prayer in front of the school building", category: "Campus", position: "50% 62%" },
  building: { src: schoolBuilding, alt: "The school building with The Sujan Public H.S. School name board", category: "Campus", position: "50% 35%" },
  entrance: { src: studentsAtEntrance, alt: "Students and staff gathered at the main entrance of the school", category: "Campus" },
  seniors: { src: seniorStudentsEntrance, alt: "Senior students with their certificates at the school entrance", category: "Student Life", position: "50% 70%" },
  drill: { src: assemblyDrill, alt: "Students in uniform taking part in morning assembly exercises outside the school building", category: "Sports", position: "50% 70%" },
  flag: { src: flagHoisting, alt: "Flag hoisting ceremony at the school entrance", category: "Events" },
  flagCeremony: { src: flagCeremony, alt: "Guests and staff at the school flag ceremony", category: "Events" },
  prayerHall: { src: prayerHallGathering, alt: "Students seated in the school hall during a special gathering", category: "Student Life" },
  hallStage: { src: assemblyHallStage, alt: "The school's assembly hall and stage", category: "Campus" },
  annualDance: { src: annualFunctionDance, alt: "Students performing a dance at the Annual Function", category: "Culture" },
  juniorDance: { src: juniorDance, alt: "Junior students performing a dance on stage at the Annual Function", category: "Culture" },
  drama: { src: stageDrama, alt: "Students performing a play in costume at the Annual Function", category: "Culture" },
  folk: { src: folkPerformance, alt: "Students in traditional dress performing at the Annual Function", category: "Culture" },
  classical: { src: classicalDance, alt: "A student performing a classical dance on stage", category: "Culture" },
  groupDance: { src: groupDance, alt: "Students performing a group dance in colourful costumes", category: "Culture" },
  prizeStage: { src: prizeWinnersStage, alt: "Students in uniform holding certificates on the school stage", category: "Achievements", position: "50% 40%" },
  winners: { src: certificateWinners, alt: "Prize winners with their certificates at the Annual Function", category: "Achievements" },
  award: { src: awardCeremony, alt: "A young student receiving an award from guests at the Annual Function", category: "Achievements" },
  certificate: { src: studentCertificate, alt: "A student receiving a certificate in the school hall", category: "Achievements" },
  felicitation: { src: studentFelicitation, alt: "A student being felicitated in the school hall", category: "Achievements" },
  recognition: { src: studentRecognition, alt: "A student being recognised in front of the school community", category: "Achievements" },
  staff: { src: teachingStaff, alt: "Teaching staff of the school at the Annual Function", category: "Teachers" },
  staffWide: { src: staffAnnualFunction, alt: "School staff together on the Annual Function stage", category: "Teachers" },
  staffStage: { src: staffCelebration, alt: "Teachers and staff on stage at a school celebration", category: "Teachers", position: "50% 30%" },
  family: { src: schoolFamily, alt: "Teachers and students together in the school courtyard", category: "Teachers" },
  podium: { src: addressAtPodium, alt: "Addressing students from the school podium", category: "Events", position: "50% 40%" },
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
