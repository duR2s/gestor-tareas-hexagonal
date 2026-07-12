import { randomUUID } from "crypto";

export class TaskId {
  constructor(readonly value: string) {
    this.ensureIsValidUuid(value);
  }

  static create(): TaskId {
    return new TaskId(randomUUID());
  }

  private ensureIsValidUuid(id: string): void {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      throw new Error(`El ID <${id}> no es un UUID válido.`);
    }
  }
}
