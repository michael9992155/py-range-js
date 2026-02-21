export class Range implements Iterable<number> {
    readonly start: number;
    readonly stop: number;
    readonly step: number;

    constructor(start: number, stop?: number, step: number = 1) {
        if (stop === undefined) {
            this.start = 0;
            this.stop = start;
        } else {
            this.start = start;
            this.stop = stop;
        }

        if (step === 0) {
            throw new Error("range() step cannot be 0");
        }

        this.step = step;
    }

    get length(): number {
        const distance = this.stop - this.start;
        if ((this.step > 0 && distance <= 0) || (this.step < 0 && distance >= 0)) {
            return 0;
        }
        return Math.ceil(Math.abs(distance / this.step));
    }

    at(index: number): number {
        if (index < 0) index += this.length;
        if (index < 0 || index >= this.length) {
            throw new RangeError("index out of range");
        }
        return this.start + index * this.step;
    }

    includes(value: number): boolean {
        if (this.length === 0) return false;
        const offset = value - this.start;
        if (offset % this.step !== 0) return false;
        const index = offset / this.step;
        return index >= 0 && index < this.length;
    }

    *[Symbol.iterator]() {
        if (this.step > 0) {
            for (let value = this.start; value < this.stop; value += this.step) {
                yield value;
            }
        } else {
            for (let value = this.start; value > this.stop; value += this.step) {
                yield value;
            }
        }
    }

    toString() {
        return `Range(${this.start}, ${this.stop}, ${this.step})`;
    }
}

export function range(start: number, stop?: number, step?: number) {
    return new Range(start, stop, step);
}