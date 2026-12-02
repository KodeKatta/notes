// Copy buttons for the commands.
document.querySelectorAll('.cmd button').forEach((b) => {
  b.addEventListener('click', async () => {
    const text = b.parentElement.querySelector('code').innerText;
    try {
      await navigator.clipboard.writeText(text);
      b.textContent = 'Copied';
    } catch (e) {
      b.textContent = 'Select it';
    }
    setTimeout(() => (b.textContent = 'Copy'), 1500);
  });
});
