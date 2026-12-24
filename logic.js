// Each gate takes bits (0 or 1) and returns a bit.
const GATES = {
  AND: (a, b) => a & b,
  OR: (a, b) => a | b,
  NAND: (a, b) => (a & b) ^ 1,
  NOR: (a, b) => (a | b) ^ 1,
  XOR: (a, b) => a ^ b,
  XNOR: (a, b) => (a ^ b) ^ 1,
  "NOT A": (a) => a ^ 1,
};

const halfAdder = (a, b) => ({ sum: a ^ b, carry: a & b });

// A full adder is two half adders and an OR gate.
function fullAdder(a, b, cin) {
  const first = halfAdder(a, b);
  const second = halfAdder(first.sum, cin);
  return { sum: second.sum, carry: first.carry | second.carry };
}

if (typeof module !== "undefined") module.exports = { GATES, halfAdder, fullAdder };
