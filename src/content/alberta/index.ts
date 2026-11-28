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

/** LIBRARY-3 — every Alberta course other than Math 7 and Math 10C (kept in library.ts). */
export const albertaExtraCourses: LibraryCourse[] = [
  albertaMath1, albertaMath2, albertaMath3, albertaMath4, albertaMath5, albertaMath6, albertaMath8, albertaMath9,
  albertaMath201, albertaMath202, albertaMath301, albertaMath302, albertaMath31,
  albertaScience1, albertaScience2, albertaScience3, albertaScience4, albertaScience5, albertaScience6, albertaScience7, albertaScience8, albertaScience9,
  albertaScience10, albertaBiology20, albertaBiology30, albertaChemistry20, albertaChemistry30, albertaPhysics20, albertaPhysics30,
  ...Object.values(english),
  ...Object.values(french),
  ...Object.values(social),
];
