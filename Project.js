export class Project {
  #title;
  #budget;
  #isCompleted;

  constructor(title = "Без названия", budget = 0, isCompleted = false) {
    this.#title = title;
    this.#budget = budget;
    this.#isCompleted = isCompleted;
  }

  get title() {
    return this.#title;
  }
  set title(value) {
    this.#title = value;
  }

  get budget() {
    return this.#budget;
  }
  set budget(value) {
    this.#budget = value;
  }

  get isCompleted() {
    return this.#isCompleted;
  }
  set isCompleted(value) {
    this.#isCompleted = value;
  }

  #finishProject() {
    this.#isCompleted = true;
  }

  show() {
    console.log("Название:", this.#title);
    console.log("Бюджет:", this.#budget);
    console.log("Завершен:", this.#isCompleted);
  }

  delete() {
    Object.keys(this).forEach((key) => delete this[key]);
    Object.setPrototypeOf(this, null);
    console.log("Экземпляр удален");
  }

  copy() {
    return this;
  }

  static clone(project) {
    return new Project(project.title, project.budget, project.isCompleted);
  }
}
