// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.
import { describe, expect, it } from 'vitest';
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
      queue.enqueue(i);
    }

    const start = performance.now();
    for (let i = 0; i < total; i += 1) {
      expect(queue.dequeue()).toBe(i);
    }
    const elapsedMs = performance.now() - start;

    expect(queue.isEmpty()).toBe(true);
    expect(elapsedMs).toBeLessThan(200);
  });
});

describe('HashTable (H3.4)', () => {
  it.todo('set y get guardan y recuperan por clave');
  it.todo('resuelve colisiones sin perder datos');
  it.todo('crece (rehash) al superar el factor de carga');
  it.todo('busca en tiempo constante promedio con 10.000 claves');
});
