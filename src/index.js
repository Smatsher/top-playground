const out = document.getElementById('out');
document.getElementById('ping').addEventListener('click', async () => {
  out.textContent = `JS working: ${new Date().toLocaleString()}`;
});
