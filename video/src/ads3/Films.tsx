/** ADS3 — "One Line" compositions (parents3 / tutors3, 16:9 and 9:16). */
import React from "react";
import { DARK, LIGHT, OneLine, type OneLineProps } from "./engine";
import { PARENT_STATIONS } from "./parents";
import { TUTOR_STATIONS } from "./tutors";

export function OneLineFilm(props: OneLineProps) {
  return props.ad === "parents3"
    ? <OneLine manifest={props.manifest} stations={PARENT_STATIONS} theme={LIGHT} music={0.46} />
    : <OneLine manifest={props.manifest} stations={TUTOR_STATIONS} theme={DARK} music={0.44} />;
}
