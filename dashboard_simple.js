
fetch('../data/properties_small.geojson').then(r=>r.json()).then(g=>{
  const table = document.getElementById('table');
  const html = ['<table style="width:100%;border-collapse:collapse"><tr><th>الاسم</th><th>النوع</th><th>السعر</th></tr>'];
  g.features.forEach(f=> html.push(`<tr><td>${f.properties.name}</td><td>${f.properties.type}</td><td>$${f.properties.price}</td></tr>`));
  html.push('</table>');
  table.innerHTML = html.join('');
});
