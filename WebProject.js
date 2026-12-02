import { Project } from "./Project.js";

export class WebProject extends Project {
  #isResponsive;

  constructor(title, budget, isCompleted, isResponsive = true) {
    super(title, budget, isCompleted);
    this.#isResponsive = isResponsive;
  }

  get isResponsive() {
    return this.#isResponsive;
  }
  set isResponsive(value) {
    this.#isResponsive = value;
  }

  show() {
    super.show();
    console.log("Адаптивный дизайн:", this.#isResponsive);
    console.log("-------------------");
  }

  delete() {
    super.delete();
  }

  copy() {
    return this;
  }

  static clone(webProject) {
    return new WebProject(
      webProject.title,
      webProject.budget,
      webProject.isCompleted,
      webProject.isResponsive
    );
  }
}
