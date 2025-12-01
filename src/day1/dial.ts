export class Dial {
  public current: number = 50;

  public decrease(amount: number) {
    let rotations: number = this.current - amount;

    if (rotations >= 0) {
      this.current = rotations;
      return;
    }

    this.current = 100 + rotations;
  }

  public increase(amount: number) {
    let rotations: number = this.current + amount;

    if (rotations <= 99) {
      this.current = rotations;
      return;
    }

    this.current = Math.abs(100 - rotations);
  }
}
