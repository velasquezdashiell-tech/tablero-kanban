import { describe, expect, it } from 'vitest';
import { HashTable } from '../../src/shared/structures/hash-table.js';
import { Queue } from '../../src/shared/structures/queue.js';

describe('DoublyLinkedList (H3.1)', () => {
  it.todo('append y prepend agregan al final y al inicio');
  it.todo('removeAt elimina por posición y reconecta los vecinos');
  it.todo('toArray recorre de inicio a fin');
});

describe('Queue (H3.3)', () => {
  it('dequeue devuelve en el mismo orden en que entraron (FIFO)', () => {
    const queue = new Queue<string>();
    queue.enqueue('A');
    queue.enqueue('B');
    queue.enqueue('C');

    expect(queue.dequeue()).toBe('A');
    expect(queue.dequeue()).toBe('B');
    expect(queue.dequeue()).toBe('C');
    expect(queue.dequeue()).toBeUndefined();
  });

  it('dequeue es O(1) con 100.000 elementos', () => {
    const queue = new Queue<number>();
    const total = 100_000;

    for (let i = 0; i < total; i += 1) {
      queue.enqueue(1);
    }

    const start = performance.now();
    for (let i = 0; i < total; i += 1) {
      expect(queue.dequeue()).toBe(1);
    }
    const elapsedMs = performance.now() - start;

    expect(queue.dequeue()).toBeUndefined();
    expect(elapsedMs).toBeLessThan(1500);
  });
});

describe('HashTable (H3.4)', () => {
  it('set y get guardan y recuperan por clave', () => {
    const table = new HashTable<string, number>();
    table.set('arroz', 250);
    table.set('harina', 180);
    table.set('arroz', 275);

    expect(table.get('arroz')).toBe(275);
    expect(table.get('harina')).toBe(180);
    expect(table.get('cafe')).toBeUndefined();
  });

  it('resuelve colisiones sin perder datos', () => {
    const table = new HashTable<string, string>(2, 10);
    table.set('k1', 'valor1');
    table.set('k2', 'valor2');
    table.set('k3', 'valor3');
    table.set('k4', 'valor4');

    expect(table.size).toBe(4);
    expect(table.get('k1')).toBe('valor1');
    expect(table.get('k2')).toBe('valor2');
    expect(table.get('k3')).toBe('valor3');
    expect(table.get('k4')).toBe('valor4');
  });

  it('crece (rehash) al superar el factor de carga', () => {
    const table = new HashTable<string, number>(4, 0.75);
    const initialCapacity = table.capacity;

    for (let i = 0; i < 100; i += 1) {
      table.set(`prod-${i}`, i);
    }

    expect(table.capacity).toBeGreaterThan(initialCapacity);
    expect(table.size).toBe(100);
    expect(table.get('prod-77')).toBe(77);
  });

  it('busca en tiempo constante promedio con 10.000 claves', () => {
    const table = new HashTable<string, number>();
    const total = 10_000;

    for (let i = 0; i < total; i += 1) {
      table.set(`key-${i}`, i);
    }

    const start = performance.now();
    for (let i = 0; i < total; i += 1) {
      expect(table.get(`key-${i}`)).toBe(i);
    }
    const elapsedMs = performance.now() - start;

    expect(elapsedMs).toBeLessThan(1500);
  });
});