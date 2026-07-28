# JavaScript Data Types

This file summarizes built-in JavaScript data types with short examples.

## Primitive types
- `undefined` — value when a variable is declared but not assigned
```js
let a;
console.log(a); // undefined
```

- `null` — explicit absence of value
```js
const b = null;
```

- `boolean` — `true` or `false`
```js
const ok = true;
```

- `number` — double-precision IEEE 754 (integers and floats)
```js
const n = 42;
const f = 3.14;
```

- `bigint` — arbitrary precision integers
```js
const big = 123n;
```

- `string` — text
```js
const s = 'hello';
```

- `symbol` — unique identifier (often for object keys)
```js
const id = Symbol('id');
```

## Object (non-primitive) types
- `Object` — general key/value container
```js
const obj = {x: 1};
```

- `Array` — ordered list (specialized object)
```js
const arr = [1, 2, 3];
```

- `Function` — callable objects
```js
function fn() { return 1; }
```

- `Date`, `RegExp` — built-in object types
```js
const d = new Date();
const re = /abc/;
```

- Collections: `Map`, `Set`, `WeakMap`, `WeakSet`
```js
const m = new Map();
const sset = new Set([1,2]);
```

- Typed arrays and buffers: `ArrayBuffer`, `Uint8Array`, etc.
```js
const buf = new ArrayBuffer(8);
const view = new Uint8Array(buf);
```

## Notes
- `typeof null` returns `"object"` (historical quirk).
- Primitives are immutable; objects are mutable and compared by reference.

---

Tell me if you want a short quiz or code samples to practice each type.
