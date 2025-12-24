
  function parseBool(input) {
    if (typeof input !== 'string') return null;
    let s = input.trim().toLowerCase();
    if (s === 'true' || s === 'yes') return true;
    if (s === 'false' || s === 'no') return false;
    return null;
  }

  const opEl = document.getElementById('operator');
  const val2El = document.getElementById('val2');
  opEl.addEventListener('change', () => {
    val2El.disabled = (opEl.value === '!');
  });

  document.getElementById('Btn').addEventListener('click', () => {
    const rawA = document.getElementById('val1').value;
    const rawB = document.getElementById('val2').value;
    const op = opEl.value;
    const out = document.getElementById('result');

    const a = parseBool(rawA);
    if (a === null) { out.innerText = 'Invalid first value (use true/false/yes/no)'; return; }

    if (op === '!') {
      out.innerText = String(!a);
      return;
    }

    const b = parseBool(rawB);
    if (b === null) { out.innerText = 'Invalid second value (use true/false/yes/no)'; return; }

    if (op === '&&') out.innerText = String(a && b);
    else if (op === '||') out.innerText = String(a || b);
  });
