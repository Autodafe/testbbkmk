const range = document.querySelector('.form__range');
  const value = document.querySelector('.form__range-value');

  value.textContent = range.value + ' %';

  range.addEventListener('input', () => {
    value.textContent = range.value + ' %';
  });

  range.addEventListener('input', () => {
  const val = range.value;

  value.textContent = val + ' %';

  range.style.background = `
    linear-gradient(
      to right,
      #2f80ed 0%,
      #2f80ed ${val}%,
      #ccc ${val}%,
      #ccc 100%
    )
  `;
});
