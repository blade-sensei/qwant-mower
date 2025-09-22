export class IDGenerator  {
  static generate(): string {
  return `id-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}
}
