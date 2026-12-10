import type { MarkFinish, ResolvedColors } from "./types.js";

export function renderImageArtwork(image: string): string {
  return `<image href="${image}" x="17" y="17" width="86" height="86" preserveAspectRatio="xMidYMid meet"/>`;
}

interface DieCutOptions {
  id: string;
  artwork: string;
  finish: MarkFinish;
  colors: ResolvedColors;
  locked: boolean;
  custom: boolean;
}

export function renderDieCut({ id, artwork, finish, colors, locked, custom }: DieCutOptions): string {
  if (finish === "ink" && !custom) return artwork;

  const border = locked ? "#cbccca" : "#edcf94";
  const edge = locked ? "#656965" : "#695037";
  const ink = colors.primaryCss;

  // Derive the edge from the artwork's opacity so a transparent logo keeps its own outline.
  const treatment = finish === "enamel"
    ? `
      <feMorphology in="SourceAlpha" operator="dilate" radius="3.6" result="spread"/>
      <feGaussianBlur in="spread" stdDeviation="1.05"/>
      <feComponentTransfer result="silhouette"><feFuncA type="linear" slope="4" intercept="-1.55"/></feComponentTransfer>
      <feOffset in="silhouette" dx="0" dy="2.6" result="depth"/>
      <feFlood flood-color="${edge}"/>
      <feComposite in2="depth" operator="in" result="casting"/>
      <feFlood flood-color="${border}"/>
      <feComposite in2="silhouette" operator="in" result="rim"/>
      ${!locked && custom ? `
        <feFlood flood-color="${colors.face}" flood-opacity=".28"/>
        <feComposite in2="silhouette" operator="in" result="tint"/>` : ""}
      <feOffset in="silhouette" dx=".7" dy="1.5" result="rimInset"/>
      <feComposite in="silhouette" in2="rimInset" operator="out" result="lightEdge"/>
      <feFlood flood-color="#fff4d9" flood-opacity=".88"/>
      <feComposite in2="lightEdge" operator="in" result="glint"/>
      ${locked ? '<feColorMatrix in="SourceGraphic" type="saturate" values="0" result="face"/>' : ""}
      <feMerge>
        <feMergeNode in="casting"/>
        <feMergeNode in="rim"/>
        ${!locked && custom ? '<feMergeNode in="tint"/>' : ""}
        <feMergeNode in="glint"/>
        <feMergeNode in="${locked ? "face" : "SourceGraphic"}"/>
      </feMerge>`
    : `
      <feColorMatrix in="SourceGraphic" type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -.18 -.60 -.06 0 1" result="density"/>
      <feComposite in="density" in2="SourceAlpha" operator="in" result="impression"/>
      <feFlood flood-color="${ink}"/>
      <feComposite in2="impression" operator="in"/>`;

  return `<defs><filter id="cut-${id}" x="0" y="0" width="120" height="120"
    filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
    ${treatment}
  </filter></defs>
  <g filter="url(#cut-${id})">${artwork}</g>`;
}
