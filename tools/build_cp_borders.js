// Builds data/cp-borders.geo.json: one outline per carbon pricing scheme that has a border measure
// (borderStatus != "none"), dissolved with topojson.merge so only the outer perimeter remains.
// Usage: npm i topojson-client world-atlas us-atlas && node tools/build_cp_borders.js
// Same Natural Earth 1:50m source as data/world.geo.json (Antarctica left out, 2-decimal coordinates,
// rings that cross 180 E continue past it); US states from us-atlas.
// Re-run it whenever a scheme is added or its geo / borderStatus changes (the page falls back to
// per-country outlines for a scheme that is missing from this file).
const fs=require('fs'),path=require('path'),tc=require('topojson-client');
const root=path.join(__dirname,'..');
const cp=JSON.parse(fs.readFileSync(path.join(root,'data/carbon_pricing.json')));
const world=require('world-atlas/countries-50m.json'),us=require('us-atlas/states-10m.json');
const r2=x=>Math.round(x*100)/100;
const area=r=>{let a=0;for(let i=1;i<r.length;i++)a+=r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1];return Math.abs(a/2)};
const clean=r=>{const o=[];for(const p of r){const q=[r2(p[0]),r2(p[1])],l=o[o.length-1];if(!l||l[0]!==q[0]||l[1]!==q[1])o.push(q)}
  if(o.length&&(o[0][0]!==o[o.length-1][0]||o[0][1]!==o[o.length-1][1]))o.push(o[0].slice());return o.length>=4&&area(o)>0?o:null};
const jumps=r=>{for(let i=1;i<r.length;i++)if(Math.abs(r[i][0]-r[i-1][0])>180)return true;return false};
const feats=[],bad=[];
for(const s of cp.schemes){
  if(s.borderStatus==='none')continue;
  const b=['in_force','scheduled'].includes(s.borderStatus)?'f':'p';
  const pick=(topo,obj,key,names)=>{const g=topo.objects[obj].geometries.filter(x=>names.includes(x.properties.name));
    const miss=names.filter(n=>!g.some(x=>x.properties.name===n));if(miss.length)bad.push([s.id,miss]);return g.length?tc.merge(topo,g):null};
  const parts=[];
  if(s.geo.countries){const m=pick(world,'countries','name',s.geo.countries);if(m)parts.push(...m.coordinates)}
  if(s.geo.usStates){const m=pick(us,'states','name',s.geo.usStates);if(m)parts.push(...m.coordinates)}
  const out=[];
  for(const poly of parts){const rings=[];poly.forEach(r=>{let c=clean(r);if(!c)return;if(jumps(c))c=c.map(p=>[p[0]<0?r2(p[0]+360):p[0],p[1]]);rings.push(c)});if(rings.length&&clean(poly[0]))out.push(rings)}
  if(out.length)feats.push({type:'Feature',properties:{id:s.id,b},geometry:{type:'MultiPolygon',coordinates:out}});
}
if(bad.length)console.log('missing names',JSON.stringify(bad));
const f=path.join(root,'data/cp-borders.geo.json');
fs.writeFileSync(f,JSON.stringify({type:'FeatureCollection',features:feats}));
console.log('features',feats.map(x=>x.properties.id+':'+x.properties.b).join(' '),'size',fs.statSync(f).size);
