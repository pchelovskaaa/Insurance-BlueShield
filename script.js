function calculateInsurance() {
  const type = document.getElementById('insuranceType').value;
  const term = Number(document.getElementById('term').value);
  const amount = Number(document.getElementById('amount').value);
  const age = Number(document.getElementById('age').value);
  const risks = document.getElementById('extraRisks').checked;
  const franchise = document.getElementById('franchise').checked;
  const resultBox = document.getElementById('result');

  const config = {
    auto: { base: 0.052, label: 'Автострахування' },
    travel: { base: 0.031, label: 'Туристичне страхування' },
    health: { base: 0.044, label: 'Медичне страхування' },
    property: { base: 0.027, label: 'Страхування майна' }
  };

  if (!type || !term || !amount || !age) {
    resultBox.innerHTML = '<strong>Будь ласка, заповніть усі поля калькулятора.</strong>';
    return;
  }

  let ageCoef = 1;
  if (age < 25) ageCoef = 1.18;
  else if (age <= 45) ageCoef = 1.0;
  else if (age <= 60) ageCoef = 1.12;
  else ageCoef = 1.28;

  let termCoef = 1 + (term / 12) * 0.35;
  let riskCoef = risks ? 1.15 : 1;
  let franchiseCoef = franchise ? 0.9 : 1;

  const baseRate = config[type].base;
  const premium = amount * baseRate * ageCoef * termCoef * riskCoef * franchiseCoef;
  const rounded = Math.round(premium);

  resultBox.innerHTML = `
    <div class="result-price">${rounded.toLocaleString('uk-UA')} грн</div>
    <p class="result-note">Орієнтовна вартість поліса для виду «${config[type].label}». Розрахунок виконано за внутрішньою моделлю: базова ставка × строк × вік × додаткові ризики × франшиза.</p>
  `;
}

function markActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page) link.classList.add('active');
  });
}

document.addEventListener('DOMContentLoaded', markActiveNav);
