document.getElementById('buildRefBtn').addEventListener('click', async () => {
  const refFolder = document.getElementById('refFolder').files;
  const refs = Array.from(refFolder).map(f => f.name);
  await fetch('http://127.0.0.1:8080/api/build_refs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refs })
  });
  document.getElementById('sortBtn').disabled = false;
  logStatus('✅ Reference built successfully.');
});

document.getElementById('sortBtn').addEventListener('click', async () => {
  const unsorted = Array.from(document.getElementById('unsortedFolder').files).map(f => f.name);
  const res = await fetch('http://127.0.0.1:8080/api/sort_photos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ unsorted })
  });
  const result = await res.json();
  logStatus('✅ Sorting completed. Check output folder.');
});

function logStatus(text) {
  const log = document.getElementById('statusLog');
  log.textContent += `${text}
`;
}
