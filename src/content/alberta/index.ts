import type { LibraryCourse } from "@/content/library";
import { albertaMath1, albertaMath2, albertaMath3 } from "@/content/alberta/math1to3";
import { albertaMath4, albertaMath5, albertaMath6 } from "@/content/alberta/math4to6";
import { albertaMath8, albertaMath9 } from "@/content/alberta/math8to9";
import { albertaMath201, albertaMath202, albertaMath301, albertaMath302, albertaMath31 } from "@/content/alberta/mathHigh";
import { albertaScience1, albertaScience2, albertaScience3, albertaScience4, albertaScience5, albertaScience6 } from "@/content/alberta/science1to6";
import { albertaScience7, albertaScience8, albertaScience9 } from "@/content/alberta/science7to9";
import { albertaBiology20, albertaBiology30, albertaChemistry20, albertaChemistry30, albertaPhysics20, albertaPhysics30, albertaScience10 } from "@/content/alberta/scienceHigh";
import * as english from "@/content/alberta/english";
import * as french from "@/content/alberta/french";
import * as social from "@/content/alberta/social";
import { extendCourse, mergeAdditions } from "@/content/alberta/extend";
import { mathK6Additions } from "@/content/alberta/more/mathK6";
import { math89Additions } from "@/content/alberta/more/math89";
import { mathHighAdditions } from "@/content/alberta/more/mathHigh";
import { albertaMath103, albertaMath203, albertaMath303 } from "@/content/alberta/more/mathDash3";
import { scienceK6Additions } from "@/content/alberta/more/scienceK6";
import { frenchAdditions } from "@/content/alberta/more/french";
import { socialAdditions, albertaSocial102, albertaSocial202, albertaSocial302 } from "@/content/alberta/more/social";
import { englishAdditions, albertaEnglish102, albertaEnglish202, albertaEnglish302 } from "@/content/alberta/more/english";
import { albertaScience14, albertaScience20, albertaScience24, albertaScience30 } from "@/content/alberta/more/scienceStreams";

/** LIBRARY-4 — chapters that complete existing courses (one map per content file). */
const additions = mergeAdditions(mathK6Additions, math89Additions, mathHighAdditions, scienceK6Additions, englishAdditions, frenchAdditions, socialAdditions);

/** LIBRARY-3 — every Alberta course other than Math 7 and Math 10C (kept in library.ts). */
const baseCourses: LibraryCourse[] = [
  albertaMath1, albertaMath2, albertaMath3, albertaMath4, albertaMath5, albertaMath6, albertaMath8, albertaMath9,
  albertaMath201, albertaMath202, albertaMath301, albertaMath302, albertaMath31,
  albertaScience1, albertaScience2, albertaScience3, albertaScience4, albertaScience5, albertaScience6, albertaScience7, albertaScience8, albertaScience9,
  albertaScience10, albertaBiology20, albertaBiology30, albertaChemistry20, albertaChemistry30, albertaPhysics20, albertaPhysics30,
  ...Object.values(english),
  ...Object.values(french),
  ...Object.values(social),
];

/** LIBRARY-4 — courses added to complete the Alberta program (other streams). */
const newCourses: LibraryCourse[] = [albertaMath103, albertaMath203, albertaMath303, albertaScience14, albertaScience24, albertaScience20, albertaScience30, albertaEnglish102, albertaEnglish202, albertaEnglish302, albertaSocial102, albertaSocial202, albertaSocial302];

export const albertaExtraCourses: LibraryCourse[] = [...baseCourses.map((course) => extendCourse(course, additions[course.slug])), ...newCourses];
