import type { IconType } from "react-icons";
import { LuGlobe, LuGraduationCap, LuShieldCheck } from "react-icons/lu";
import type { Shelf } from "../data/projects";

/** The icon on each shelf's label tape and on units without a screenshot. */
export const SHELF_ICONS: Record<Shelf, IconType> = {
  security: LuShieldCheck,
  web: LuGlobe,
  coursework: LuGraduationCap,
};
