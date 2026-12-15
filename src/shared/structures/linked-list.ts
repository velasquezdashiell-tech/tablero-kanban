class DoublyLinkedListNode<T> {
    value: T;
    next: DoublyLinkedListNode<T> | null = null;
    prev: DoublyLinkedListNode<T> | null = null;

    constructor(value: T) {
        this.value = value;
    }
}

export class DoublyLinkedList<T> {
    private head: DoublyLinkedListNode<T> | null = null;
    private tail: DoublyLinkedListNode<T> | null = null;
    private length = 0;

    get size(): number {
        return this.length;
    }

    prepend(value: T): void {
        const node = new DoublyLinkedListNode(value);

        if (!this.head) {
            this.head = node;
            this.tail = node;
        } else {
            node.next = this.head;
            this.head.prev = node;
            this.head = node;
        }

        this.length += 1;
    }

    append(value: T): void {
        const node = new DoublyLinkedListNode(value);

        if (!this.tail) {
            this.head = node;
            this.tail = node;
        } else {
            node.prev = this.tail;
            this.tail.next = node;
            this.tail = node;
        }

        this.length += 1;
    }

    removeAt(index: number): T | undefined {
        if (index < 0 || index >= this.length) {
            return undefined;
        }

        let current: DoublyLinkedListNode<T> | null;

        if (index < Math.floor(this.length / 2)) {
            current = this.head;
            for (let i = 0; i < index; i += 1) {
                current = current?.next ?? null;
            }
        } else {
            current = this.tail;
            for (let i = this.length - 1; i > index; i -= 1) {
                current = current?.prev ?? null;
            }
        }

        if (!current) {
            return undefined;
        }

        if (current.prev) {
            current.prev.next = current.next;
        } else {
            this.head = current.next;
        }

        if (current.next) {
            current.next.prev = current.prev;
        } else {
            this.tail = current.prev;
        }

        current.next = null;
        current.prev = null;
        this.length -= 1;

        return current.value;
    }

    toArray(): T[] {
        const result: T[] = [];
        let current = this.head;

        while (current) {
            result.push(current.value);
            current = current.next;
        }

        return result;
    }
}