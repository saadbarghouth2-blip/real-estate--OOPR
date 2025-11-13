
Promise.all([fetch('../data/properties_small.geojson').then(r=>r.json())]).then(([g])=>{
  const data = g.features.map(f=>f.properties);
  const labels = data.map(d=>d.name);
  const prices = data.map(d=>d.price);
  const ctx1 = document.getElementById('chart1').getContext('2d');
  new Chart(ctx1, {type:'bar', data:{labels, datasets:[{label:'Price', data:prices}]}});
  const types = {};
  data.forEach(d=> types[d.type]=(types[d.type]||0)+1);
  const ctx2 = document.getElementById('chart2').getContext('2d');
  new Chart(ctx2, {type:'doughnut', data:{labels:Object.keys(types), datasets:[{data:Object.values(types)}]}});
  const admin = document.getElementById('adminTable');
  admin.innerHTML = '<pre>'+JSON.stringify(data, null, 2)+'</pre>';
});
