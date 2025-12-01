export class Dial {
  public current: number = 50;

  public decrease(amount: number) {
    let rotations: number = this.current - amount;

    if (rotations >= 0) {
      this.current = rotations;
      return false;
    }

    const prev = this.current;
    this.current = 100 + rotations;
    // technically we don't cross zero if we start on zero
    return prev !== 0;
  }

  public increase(amount: number) {
    let rotations: number = this.current + amount;

    if (rotations <= 99) {
      this.current = rotations;
      return false;
    }

    const prev = this.current;
    this.current = Math.abs(100 - rotations);
    // technically we don't cross zero if we start on zero
    return prev !== 0;
  }
}
