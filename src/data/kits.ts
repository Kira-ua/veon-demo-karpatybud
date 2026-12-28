// What each price level includes. Source: ux/demo-home.md, «Состав комплектаций» (client's price page).
import type { Level } from "./projects";

/** Works in building order, from the ground up; `from` is the level that adds the work. */
export const works: { name: string; from: Level }[] = [
  { name: "Ескізно-проєктна документація", from: "karkas" },
  { name: "Фундамент", from: "karkas" },
  { name: "Домокомплект", from: "karkas" },
  { name: "Дах", from: "karkas" },
  { name: "Утеплення та пароізоляція", from: "plus" },
  { name: "Фасад", from: "plus" },
  { name: "Вікна та вхідні двері", from: "plus" },
  { name: "Тераси та балкони", from: "plus" },
  { name: "Вентиляція", from: "turnkey" },
  { name: "Електромережа", from: "turnkey" },
  { name: "Опалення та водопостачання", from: "turnkey" },
  { name: "Внутрішнє оздоблення", from: "turnkey" },
];
/** In «Каркас +» ventilation is included in some projects only. */
export const dependsOnProject = { level: "plus" as Level, work: "Вентиляція" };
