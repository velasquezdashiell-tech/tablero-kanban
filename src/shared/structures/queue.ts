type QueueNode<T> = {
    value: T;
    next: QueueNode<T> | null;
};

export class Queue<T> {
    private head: QueueNode<T> | null = null;
    private tail: QueueNode<T> | null = null;
    private count = 0;

    enqueue(value: T): void {
        const node: QueueNode<T> = { value, next: null };

        if (!this.tail) {
            this.head = node;
            this.tail = node;
        } else {
            this.tail.next = node;
            this.tail = node;
        }

        this.count += 1;
    }

    dequeue(): T | undefined {
        if (!this.head) {
            return undefined;
        }

        const value = this.head.value;
        this.head = this.head.next;
        this.count -= 1;

        if (!this.head) {
            this.tail = null;
        }

        return value;
    }

    peek(): T | undefined {
        return this.head?.value;
    }

    isEmpty(): boolean {
        return this.count === 0;
    }

    get size(): number {
        return this.count;
    }
}