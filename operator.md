# Operators in JavaScript

This file summarizes the main operator types in JavaScript with short examples.

## Arithmetic
- `+`, `-`, `*`, `/`, `%`, `**`
```js
3 + 2; // 5
5 ** 2; // 25
```

## Assignment
- `=`, `+=`, `-=`, `*=`, `/=`
```js
let x = 1;
x += 2; // x = 3
```

## Comparison
- `==`, `!=`, `===`, `!==`, `<`, `>`, `<=`, `>=`
```js
1 == '1'; // true
1 === '1'; // false
```

## Logical
- `&&`, `||`, `!`
```js
true && false; // false
```

## Bitwise
- `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`
```js
5 & 3; // 1
```

## Unary
- `typeof`, `void`, `delete`, unary `+`, unary `-`, `!`
```js
typeof 42; // "number"
```

## Conditional (Ternary)
- `condition ? expr1 : expr2`
```js
const a = 5;
const res = a > 3 ? 'big' : 'small';
```

## String
- `+` (concatenation)
```js
'a' + 'b'; // 'ab'
```

## Relational / Membership
- `in`
```js
'length' in [];
```

## Comma (Sequence)
- `,` (evaluates multiple expressions, returns last)
```js
let a = (1, 2, 3); // a = 3
```

## Object / Property / Creation
- `new`, `.`, `[]`, `delete`
```js
const d = new Date();
obj.prop; obj['prop'];
```

## Modern / Syntax operators
- `...` (spread/rest), `?.` (optional chaining), `??` (nullish coalescing), `await`
```js
const arr2 = [...arr];
obj?.prop;
const val = x ?? 'default';
```

---

If you want, I can add this link to the README or expand each section with more examples.
