// Tipos comunes de las páginas legales.
// Marcas que se pueden usar dentro de los textos:
//   **negrita**  ·  `código`  ·  [texto](https://enlace)
//   {name} {enterprise} {address} {website}  ·  {email} (enlace mailto)  ·  {gba} (datos de la autoridad belga)
export type Block =
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { h3: string }
  | { table: { head: string[]; rows: string[][] } };

export interface Section { title: string; blocks: Block[] }

export interface LegalDoc {
  title: string;
  description: string;
  updatedLabel: string;
  updated: string;
  back: string;
  sections: Section[];
}
