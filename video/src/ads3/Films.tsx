/** ADS3 — "One Line" compositions (parents3 / tutors3, EN and FR, 16:9 and 9:16). */
import React, { useMemo } from "react";
import { DARK, LIGHT, OneLine, type OneLineProps } from "./engine";
import { parentStations } from "./parents";
import { tutorStations } from "./tutors";

export function OneLineFilm(props: OneLineProps) {
  const parents = props.ad === "parents3";
  // Stations are memoised: the engine measures every path once per station list.
  const stations = useMemo(() => (parents ? parentStations(props.locale) : tutorStations(props.locale)), [parents, props.locale]);
  return <OneLine manifest={props.manifest} stations={stations} theme={parents ? LIGHT : DARK} music={parents ? 0.46 : 0.44} />;
}
