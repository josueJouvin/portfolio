/**
 * Paleta de la escena 3D según el tema.
 * Dark = atardecer costeño ecuatoriano. Light = día soleado en la playa.
 * Evita usar CSS variables desde three.js (R3F espera THREE.Color o string hex).
 */

export type ScenePalette = {
  fogColor: string;
  fogNear: number;
  fogFar: number;
  oceanColor: string;
  oceanHighlight: string;
  sandColor: string;
  sunColor: string;
  sunEmissive: string;
  sunIntensity: number;
  fillColor: string;
  fillIntensity: number;
  ambientColor: string;
  ambientIntensity: number;
  palmTrunk: string;
  palmLeaves: string;
  monitorBody: string;
  monitorScreen: string;
  monitorScreenEmissiveIntensity: number;
  controllerBody: string;
  controllerAccent: string;
};

export const scenePalette: { dark: ScenePalette; light: ScenePalette } = {
  dark: {
    fogColor: "#1a1a2e",
    fogNear: 25,
    fogFar: 70,

    // Agua
    oceanColor: "#0a1a3a",
    oceanHighlight: "#6b3fa0",

    // Arena
    sandColor: "#2a1a24",

    // Sol / luz principal
    sunColor: "#ff7a3d",
    sunEmissive: "#ff5a1a",
    sunIntensity: 2.2,

    // Luz rellena fría
    fillColor: "#6b3fa0",
    fillIntensity: 0.5,

    ambientColor: "#8e7fb8",
    ambientIntensity: 0.4,

    // Palmeras
    palmTrunk: "#2a1a0e",
    palmLeaves: "#0a2420",

    // Tech
    monitorBody: "#1a1a2a",
    // Celeste/cian en la pantalla: contrasta con el naranja del título y
    // comunica "código / pantalla" mejor que un glow naranja (que competía
    // visualmente con el H1).
    monitorScreen: "#6ec5e0",
    monitorScreenEmissiveIntensity: 1.1,
    // Controller body más claro para que se lea contra el cielo de atardecer
    // (en contraluz, un color muy oscuro se vuelve silueta ilegible).
    controllerBody: "#3a3a5c",
    controllerAccent: "#ff7a3d",
  },
  light: {
    fogColor: "#d6ecff",
    fogNear: 30,
    fogFar: 80,

    oceanColor: "#3aa9c9",
    oceanHighlight: "#6ec5e0",

    sandColor: "#e8d49a",

    sunColor: "#fff2a3",
    sunEmissive: "#fff7c0",
    sunIntensity: 2.4,

    fillColor: "#a5d8e8",
    fillIntensity: 0.6,

    ambientColor: "#e0efff",
    ambientIntensity: 0.7,

    palmTrunk: "#6b4a2a",
    palmLeaves: "#2f7a4f",

    monitorBody: "#2a2a3a",
    monitorScreen: "#6ec5e0",
    monitorScreenEmissiveIntensity: 0.8,
    controllerBody: "#2a2a3a",
    controllerAccent: "#3aa9c9",
  },
};
