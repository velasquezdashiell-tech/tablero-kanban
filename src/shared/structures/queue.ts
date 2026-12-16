export class Queue<T> {
    private items: Array<T | undefined> = [];
    private head = 0;
    private tail = 0;
    private count = 0;

    enqueue(value: T): void {
        this.items[this.tail] = value;
        this.tail += 1;
        this.count += 1;
    }

    dequeue(): T | undefined {
        if (this.count === 0) {
            return undefined;
        }

        const value = this.items[this.head];
        this.items[this.head] = undefined;
        this.head += 1;
        this.count -= 1;

        if (this.count === 0) {
            this.head = 0;
            this.tail = 0;
            this.items = [];
        }

        return value;
    }

    peek(): T | undefined {
        if (this.count === 0) {
            return undefined;
        }
        return this.items[this.head];
    }

    isEmpty(): boolean {
        return this.count === 0;
    }

    get size(): number {
        return this.count;
    }
}