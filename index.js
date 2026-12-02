import { WebProject } from "./WebProject.js";

const projects = [
  new WebProject("Интернет-магазин", 50000, true, true),
  new WebProject("Сайт-визитка", 10000, false, false)
];

projects.forEach((project) => project.show());
