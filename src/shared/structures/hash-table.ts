// Historia H3.4 · Tabla hash con manejo de colisiones. Escríbela a mano.
// NO uses Map ni objetos como diccionario por dentro: el punto es construir la tuya.
//
// Pasos sugeridos:
//   1. Un arreglo de "cubetas" (buckets) de tamaño fijo, por ejemplo 64.
//   2. Una función hash que convierta la clave (texto) en un índice de ese arreglo.
//   3. Colisiones por encadenamiento: cada cubeta guarda una lista de pares [clave, valor].
//   4. Cuando el factor de carga (elementos / cubetas) pase de 0.75, duplica el arreglo
//      y reubica todo (rehash).
//
// Criterio de aceptación: búsqueda en tiempo constante promedio con 10.000 registros.

type Entry<K, V> = {
  key: K;
  value: V;
};

export class HashTable<K = string, V = unknown> {
  private buckets: Array<Array<Entry<K, V>>>;
  private count = 0;
  private readonly maxLoadFactor: number;

  constructor(initialCapacity = 16, maxLoadFactor = 0.75) {
    this.buckets = Array.from({ length: Math.max(4, initialCapacity) }, () => []);
    this.maxLoadFactor = maxLoadFactor;
  }

  private hash(key: K, capacity: number): number {
    const str = String(key);
    let hash = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % capacity;
  }

  set(key: K, value: V): void {
    if ((this.count + 1) / this.buckets.length > this.maxLoadFactor) {
      this.rehash(this.buckets.length * 2);
    }

    const index = this.hash(key, this.buckets.length);
    const bucket = this.buckets[index];

    for (const entry of bucket) {
      if (entry.key === key) {
        entry.value = value;
        return;
      }
    }

    bucket.push({ key, value });
    this.count += 1;
  }

  get(key: K): V | undefined {
    const index = this.hash(key, this.buckets.length);
    const bucket = this.buckets[index];

    for (const entry of bucket) {
      if (entry.key === key) {
        return entry.value;
      }
    }

    return undefined;
  }

  has(key: K): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: K): boolean {
    const index = this.hash(key, this.buckets.length);
    const bucket = this.buckets[index];
    const pos = bucket.findIndex((entry) => entry.key === key);

    if (pos === -1) {
      return false;
    }

    bucket.splice(pos, 1);
    this.count -= 1;
    return true;
  }

  get size(): number {
    return this.count;
  }

  get capacity(): number {
    return this.buckets.length;
  }

  private rehash(newCapacity: number): void {
    const oldBuckets = this.buckets;
    this.buckets = Array.from({ length: newCapacity }, () => []);
    this.count = 0;

    for (const bucket of oldBuckets) {
      for (const entry of bucket) {
        this.set(entry.key, entry.value);
      }
    }
  }
}