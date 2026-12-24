const input = { A: 0, B: 0, Cin: 0 };
const $ = (id) => document.getElementById(id);

const lamp = (name, bit) => `<div class="lamp${bit ? " on" : ""}"><span>${name}</span><b>${bit}</b></div>`;

function render() {
  const { A, B, Cin } = input;
  for (const k in input) {
    $(k).textContent = `${k} = ${input[k]}`;
    $(k).setAttribute("aria-pressed", String(input[k] === 1));
  }
  $("gates").innerHTML = Object.entries(GATES).map(([n, f]) => lamp(n, f(A, B))).join("");
  const h = halfAdder(A, B);
  $("half").innerHTML = lamp("Sum", h.sum) + lamp("Carry", h.carry);
  const f = fullAdder(A, B, Cin);
  $("full").innerHTML = lamp("Sum", f.sum) + lamp("Carry", f.carry);
  table();
}

function table() {
  const names = Object.keys(GATES);
  let html = `<tr><th>A</th><th>B</th>${names.map((n) => `<th>${n}</th>`).join("")}</tr>`;
  for (const a of [0, 1]) {
    for (const b of [0, 1]) {
      const active = a === input.A && b === input.B;
      html += `<tr${active ? ' class="active"' : ""}><td>${a}</td><td>${b}</td>${names.map((n) => `<td>${GATES[n](a, b)}</td>`).join("")}</tr>`;
    }
  }
  $("table").innerHTML = html;
}

for (const k in input) $(k).onclick = () => { input[k] ^= 1; render(); };
render();
