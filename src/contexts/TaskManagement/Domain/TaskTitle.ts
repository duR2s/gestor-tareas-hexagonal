export class TaskTitle {
  constructor(readonly value: string) {
    this.ensureIsValid(value);
  }

  private ensureIsValid(title: string): void {
    if (!title || title.trim() === "") {
      throw new Error("El titulo de la tarea no puede estar vacío.");
    }

    //Regla de  negocio: minimo 3 caracteres y maximo 100 caracteres
    if (title.length < 3 || title.length > 100) {
      throw new Error(
        "El titulo de la tarea debe tener entre 3 y 100 caracteres.",
      );
    }
  }
}
