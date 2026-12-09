const orShape = 'M117 42Q165 38 195 80Q165 122 117 118Q141 80 117 42Z';

const gates = {
  AND: { expression: 'Y = A · B', shape: 'M122 42H153A38 38 0 0 1 153 118H122Z', end: 191, evaluate: (a, b) => a && b },
  OR: { expression: 'Y = A + B', shape: orShape, end: 195, evaluate: (a, b) => a || b },
  NOT: { expression: 'Y = ¬A', shape: 'M122 43L189 80L122 117Z', end: 189, single: true, invert: true, evaluate: a => !a },
  NOR: { expression: 'Y = ¬(A + B)', shape: orShape, end: 195, invert: true, evaluate: (a, b) => !(a || b) },
};

const twoInputs = [[false, false], [false, true], [true, false], [true, true]];
const oneInput = [[false], [true]];

export function initLogicLab(root) {
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const form = get('[data-controls]');
  const select = form.elements.gate;
  const inputA = form.elements.a;
  const inputB = form.elements.b;
  const bLabel = get('[data-input-b]');
  const svgLabelA = get('[data-label-a]');
  const svgLabelB = get('[data-label-b]');
  const outline = get('[data-symbol]');
  const inverter = get('[data-inverter]');
  const led = get('[data-led]');
  const expr = get('[data-expression]');
  const result = get('[data-result]');
  const head = get('[data-truth-head]');
  const body = get('[data-truth-body]');
  const bits = [get('[data-bit="a"]'), get('[data-bit="b"]')];

  const wires = Object.fromEntries(['a', 'b', 'out'].map(key => [
    key, [get(`[data-wire="${key}"]`), get(`[data-signal="${key}"]`)],
  ]));

  function wire(key, path, active, hidden = false) {
    for (const drawing of wires[key]) {
      drawing.setAttribute('d', path);
      drawing.classList.toggle('is-active', active);
      drawing.toggleAttribute('hidden', hidden);
    }
  }

  function truthTable(gate, a, b) {
    const header = document.createElement('tr');
    for (const label of gate.single ? ['A', 'Y'] : ['A', 'B', 'Y']) {
      const cell = document.createElement('th');
      cell.scope = 'col';
      cell.textContent = label;
      header.append(cell);
    }
    head.replaceChildren(header);

    const rows = (gate.single ? oneInput : twoInputs).map(inputs => {
      const row = document.createElement('tr');
      if (inputs[0] === a && (gate.single || inputs[1] === b)) {
        row.setAttribute('aria-current', 'true');
      }
      for (const value of [...inputs, gate.evaluate(...inputs)]) {
        const cell = document.createElement('td');
        cell.textContent = Number(value);
        row.append(cell);
      }
      return row;
    });
    body.replaceChildren(...rows);
  }

  function render() {
    const gate = gates[select.value];
    const a = inputA.checked;
    const b = inputB.checked;
    const output = gate.evaluate(a, b);

    bLabel.hidden = !!gate.single;
    inputB.disabled = !!gate.single;
    bits[0].textContent = Number(a);
    bits[1].textContent = Number(b);
    svgLabelA.setAttribute('y', gate.single ? '80' : '61');
    svgLabelB.toggleAttribute('hidden', !!gate.single);
    outline.setAttribute('d', gate.shape);
    inverter.setAttribute('cx', gate.end + 5);
    inverter.toggleAttribute('hidden', !gate.invert);
    wire('a', gate.single ? 'M44 80H122' : 'M44 61H132', a);
    wire('b', 'M44 99H132', b && !gate.single, gate.single);
    wire('out', `M${gate.end + (gate.invert ? 10 : 0)} 80H249`, output);
    led.classList.toggle('is-active', output);
    expr.textContent = gate.expression;
    result.textContent = `Output ${Number(output)} · LED ${output ? 'on' : 'off'}`;
    truthTable(gate, a, b);
  }

  render();
  form.addEventListener('change', render);
  form.addEventListener('reset', event => {
    event.preventDefault();
    select.value = 'AND';
    inputA.checked = inputB.checked = false;
    render();
  });
  get('[data-lab-fallback]').hidden = true;
  get('[data-lab-content]').hidden = false;
}
