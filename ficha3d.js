/* =====================================================================
   FICHA 3D, ficha técnica de modelos (.glb / .gltf / .fbx) no navegador
   Usada pela Galeria 3D (galeria.html). Mesmos dados do Validador FBX:
   triângulos, vértices, malhas, materiais, texturas (nome, resolução,
   formato, tamanho), rig (ossos, skin, influências) e blend shapes
   (ARKit 52 e visemas). Nada é enviado para servidor.

   Ficha3D.analisar(arrayBuffer, nomeArquivo)  -> resultado
   Ficha3D.render(elemento, resultado)          -> desenha as tabelas
   Ficha3D.fbxParaGlb(arquivoFbx, mapaTexturas) -> Blob .glb (usa three.js;
        a página precisa do <script type="importmap"> com "three")
   ===================================================================== */
(function(){
const EN = () => !!(window.IDIOMA && window.IDIOMA() === "en");
const L = (pt, en) => EN() ? en : pt;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = n => Number(n).toLocaleString(EN() ? "en-US" : "pt-BR");
const mb = b => (b/1048576).toLocaleString(EN() ? "en-US" : "pt-BR", {maximumFractionDigits:2}) + " MB";
const isPOT = n => n > 0 && (n & (n-1)) === 0;
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
const baseName = p => String(p||"").split(/[\\/]/).pop();

const ARKIT = ["eyeBlinkLeft","eyeLookDownLeft","eyeLookInLeft","eyeLookOutLeft","eyeLookUpLeft","eyeSquintLeft","eyeWideLeft",
  "eyeBlinkRight","eyeLookDownRight","eyeLookInRight","eyeLookOutRight","eyeLookUpRight","eyeSquintRight","eyeWideRight",
  "jawForward","jawLeft","jawRight","jawOpen","mouthClose","mouthFunnel","mouthPucker","mouthLeft","mouthRight",
  "mouthSmileLeft","mouthSmileRight","mouthFrownLeft","mouthFrownRight","mouthDimpleLeft","mouthDimpleRight",
  "mouthStretchLeft","mouthStretchRight","mouthRollLower","mouthRollUpper","mouthShrugLower","mouthShrugUpper",
  "mouthPressLeft","mouthPressRight","mouthLowerDownLeft","mouthLowerDownRight","mouthUpperUpLeft","mouthUpperUpRight",
  "browDownLeft","browDownRight","browInnerUp","browOuterUpLeft","browOuterUpRight","cheekPuff","cheekSquintLeft","cheekSquintRight",
  "noseSneerLeft","noseSneerRight","tongueOut"];
const VISEMES = [["sil",["sil"]],["PP",["pp"]],["FF",["ff"]],["TH",["th"]],["DD",["dd"]],["kk",["kk"]],["CH",["ch"]],["SS",["ss"]],
  ["nn",["nn"]],["RR",["rr"]],["aa",["aa"]],["E",["e"]],["I",["i","ih"]],["O",["o","oh"]],["U",["u","ou"]]];

// ---------------------------------------------------------------- tamanho de imagem (só o cabeçalho)
const be16=(u,o)=>(u[o]<<8)|u[o+1], be32=(u,o)=>((u[o]<<24)>>>0)+(u[o+1]<<16)+(u[o+2]<<8)+u[o+3];
const le16=(u,o)=>u[o]|(u[o+1]<<8), le32=(u,o)=>(u[o]|(u[o+1]<<8)|(u[o+2]<<16)|(u[o+3]<<24))>>>0;
const sig=(u,o,s)=>[...s].every((ch,k)=>u[o+k]===ch.charCodeAt(0));
function imageHeader(u){
  if(!u || u.length < 30) return null;
  if(u[0]===0x89 && sig(u,1,"PNG")) return {w:be32(u,16), h:be32(u,20), fmt:"PNG"};
  if(u[0]===0xFF && u[1]===0xD8){
    let o = 2;
    while(o + 9 < u.length){
      if(u[o] !== 0xFF){ o++; continue; }
      const m = u[o+1];
      if(m === 0xFF){ o++; continue; }
      if(m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return {h:be16(u,o+5), w:be16(u,o+7), fmt:"JPEG"};
      if(m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)){ o += 2; continue; }
      o += 2 + be16(u,o+2);
    }
    return null;
  }
  if(sig(u,1,"KTX 20")) return {w:le32(u,20), h:le32(u,24), fmt:"KTX2"};
  if(sig(u,0,"RIFF") && sig(u,8,"WEBP")){
    if(sig(u,12,"VP8X")) return {w:1+(u[24]|(u[25]<<8)|(u[26]<<16)), h:1+(u[27]|(u[28]<<8)|(u[29]<<16)), fmt:"WEBP"};
    if(sig(u,12,"VP8 ")) return {w:le16(u,26)&0x3fff, h:le16(u,28)&0x3fff, fmt:"WEBP"};
    if(sig(u,12,"VP8L")) return {w:1+(((u[22]&0x3F)<<8)|u[21]), h:1+(((u[24]&0xF)<<10)|(u[23]<<2)|((u[22]&0xC0)>>6)), fmt:"WEBP"};
  }
  return null;
}

// ---------------------------------------------------------------- leitura do glTF / GLB
function lerGltf(buf){
  const dv = new DataView(buf);
  if(buf.byteLength >= 12 && dv.getUint32(0, true) === 0x46546C67){          // "glTF" binário
    let o = 12, json = null, bin = null;
    while(o + 8 <= buf.byteLength){
      const len = dv.getUint32(o, true), type = dv.getUint32(o + 4, true), d = new Uint8Array(buf, o + 8, len);
      if(type === 0x4E4F534A) json = JSON.parse(new TextDecoder().decode(d)); else if(type === 0x004E4942) bin = d;
      o += 8 + len;
    }
    return {json, bin, glb:true};
  }
  return {json: JSON.parse(new TextDecoder().decode(buf)), bin:null, glb:false};
}
function dataUri(uri){
  const m = /^data:[^;,]*(;base64)?,(.*)$/s.exec(uri || ""); if(!m) return null;
  if(m[1]){ const s = atob(m[2]), u = new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i] = s.charCodeAt(i); return u; }
  return new TextEncoder().encode(decodeURIComponent(m[2]));
}

function analisar(buf, nome){
  const g = lerGltf(buf), j = g.json || {};
  const buffers = (j.buffers || []).map((b, i) => i === 0 && g.bin && !b.uri ? g.bin : dataUri(b.uri));
  const viewBytes = i => { const v = (j.bufferViews||[])[i]; const b = v && buffers[v.buffer]; return b ? b.subarray(v.byteOffset||0, (v.byteOffset||0) + v.byteLength) : null; };
  const SZ = {5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}, NC = {SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};
  function acc(i){
    const a = (j.accessors||[])[i]; if(!a || a.bufferView === undefined) return null;
    const v = j.bufferViews[a.bufferView], b = buffers[v.buffer]; if(!b) return null;
    const c = SZ[a.componentType], n = NC[a.type], st = v.byteStride || c*n;
    const dv = new DataView(b.buffer, b.byteOffset + (v.byteOffset||0) + (a.byteOffset||0));
    const rd = {5126:p=>dv.getFloat32(p,true),5121:p=>dv.getUint8(p),5123:p=>dv.getUint16(p,true),5125:p=>dv.getUint32(p,true),5120:p=>dv.getInt8(p),5122:p=>dv.getInt16(p,true)}[a.componentType];
    return {count:a.count, n, get:(k,q) => rd(k*st + q*c)};
  }
  const count = i => ((j.accessors||[])[i] || {}).count || 0;
  const nodes = j.nodes || [], meshesJ = j.meshes || [], matsJ = j.materials || [];

  // ---- malhas
  const inst = meshesJ.map((_, i) => nodes.filter(n => n.mesh === i).length);
  const meshes = meshesJ.map((m, i) => {
    let tris = 0, verts = 0, uv = 0; const mats = new Set();
    for(const p of m.primitives || []){
      const mode = p.mode === undefined ? 4 : p.mode, nIdx = p.indices !== undefined ? count(p.indices) : count(p.attributes.POSITION);
      tris += mode === 4 ? nIdx / 3 : (mode === 5 || mode === 6) ? Math.max(0, nIdx - 2) : 0;
      verts += count(p.attributes.POSITION);
      uv = Math.max(uv, Object.keys(p.attributes).filter(k => /^TEXCOORD_/.test(k)).length);
      if(p.material !== undefined) mats.add((matsJ[p.material] || {}).name || L("material ","material ") + p.material);
    }
    const targets = ((m.primitives||[])[0] || {}).targets || [];
    const names = (m.extras && m.extras.targetNames) || (((m.primitives||[])[0]||{}).extras||{}).targetNames || targets.map((_, k) => "target_" + k);
    return {name: m.name || nodes.find(n => n.mesh === i)?.name || "mesh_" + i, tris: Math.round(tris), verts, uvSets: uv,
            mats: [...mats], inst: Math.max(1, inst[i]), prims: (m.primitives||[]).length, shapes: names,
            skinned: nodes.some(n => n.mesh === i && n.skin !== undefined)};
  });

  // ---- texturas (por imagem)
  const imgs = (j.images || []).map((im, i) => {
    const bytes = im.bufferView !== undefined ? viewBytes(im.bufferView) : dataUri(im.uri);
    const h = bytes ? imageHeader(bytes.subarray(0, Math.min(bytes.length, 262144))) : null;
    const tx = (j.textures || []).find(t => t.source === i && t.name);
    const nm = im.name || (im.uri && !/^data:/.test(im.uri) ? baseName(decodeURIComponent(im.uri)) : "") || (tx && tx.name) || "imagem_" + i;
    return {file: nm, w: h ? h.w : 0, h: h ? h.h : 0, fmtImg: h ? h.fmt : (im.mimeType || "").replace("image/","").toUpperCase(),
            bytes: bytes ? bytes.length : 0, source: bytes ? "emb" : "ext", slots: new Set(), mats: new Set()};
  });
  const texSrc = t => { const x = (j.textures||[])[t]; if(!x) return undefined; const e = x.extensions || {};
    return x.source ?? e.KHR_texture_basisu?.source ?? e.EXT_texture_webp?.source ?? e.EXT_texture_avif?.source; };
  const SLOT = {baseColorTexture:"BaseColor", normalTexture:"Normal", occlusionTexture:"AO", emissiveTexture:"Emissive",
    metallicRoughnessTexture:"Metal/Rough", diffuseTexture:"BaseColor", specularGlossinessTexture:"Spec/Gloss",
    clearcoatTexture:"Clearcoat", sheenColorTexture:"Sheen", transmissionTexture:"Transmission", thicknessTexture:"Thickness",
    specularTexture:"Specular", specularColorTexture:"Specular", iridescenceTexture:"Iridescence", anisotropyTexture:"Anisotropy"};
  const materials = matsJ.map((m, i) => {
    const name = m.name || "material_" + i, used = [];
    (function walk(o){ for(const [k, v] of Object.entries(o || {})){
      if(v && typeof v === "object"){
        if(/Texture$/.test(k) && v.index !== undefined){ const s = texSrc(v.index); if(s !== undefined && imgs[s]){ imgs[s].slots.add(SLOT[k] || k.replace(/Texture$/,"")); imgs[s].mats.add(name); used.push(s); } }
        else walk(v);
      } } })(m);
    return {name, users: meshes.filter(x => x.mats.includes(name)).length, tex: [...new Set(used)],
            alpha: m.alphaMode || "OPAQUE", double: !!m.doubleSided, ext: Object.keys(m.extensions || {})};
  });
  const textures = imgs.map(t => ({...t, slots:[...t.slots], mats:[...t.mats], map: [...t.slots][0] || "—"}));

  // ---- rig
  const joints = new Set(); (j.skins || []).forEach(s => (s.joints || []).forEach(x => joints.add(x)));
  const parent = new Map(); nodes.forEach((n, i) => (n.children || []).forEach(c => parent.set(c, i)));
  const roots = [...joints].filter(x => !joints.has(parent.get(x))).map(x => nodes[x].name || "node_" + x);
  const bn = [...joints].map(x => String(nodes[x].name || "").toLowerCase()), has = re => bn.some(n => re.test(n));
  let maxInf = 0, unweighted = 0, infLidas = 0;
  nodes.forEach(n => {
    if(n.mesh === undefined || n.skin === undefined) return;
    for(const p of meshesJ[n.mesh].primitives || []){
      const ws = Object.keys(p.attributes).filter(k => /^WEIGHTS_/.test(k)).map(k => acc(p.attributes[k])).filter(Boolean);
      if(!ws.length) continue;                       // ex.: malha comprimida com Draco (pesos ficam dentro do Draco)
      infLidas++;
      const float = (j.accessors[p.attributes.WEIGHTS_0] || {}).componentType === 5126;
      for(let v = 0; v < ws[0].count; v++){
        let c = 0; for(const w of ws) for(let q = 0; q < 4; q++){ const x = w.get(v, q); if(float ? x > 1e-4 : x > 0) c++; }
        if(c > maxInf) maxInf = c; if(c === 0) unweighted++;
      }
    }
  });
  const rig = {bones: joints.size, roots, skinned: nodes.filter(n => n.mesh !== undefined && n.skin !== undefined).length, maxInf, unweighted, infLidas,
    humanoid: joints.size >= 10 && has(/hips|pelvis/) && has(/spine/) && has(/head/) && has(/arm|clavicle|shoulder/) && has(/leg|thigh|knee|foot/),
    mixamo: bn.some(n => n.startsWith("mixamorig")), bindPose: (j.skins || []).some(s => s.inverseBindMatrices !== undefined)};

  // ---- blend shapes
  const shapes = [...new Set(meshes.flatMap(m => m.shapes))];
  const set = new Set(shapes.map(norm));
  const arkitFound = ARKIT.filter(n => set.has(norm(n)));
  const vt = new Set(shapes.map(s => { const m = String(s).match(/^(?:viseme|vrc\.v|v)[_.\- ]?(.+)$/i); return m ? m[1].toLowerCase() : null; }).filter(Boolean));
  const visFound = VISEMES.filter(([, al]) => al.some(a => vt.has(a))).map(([n]) => n);

  const sum = f => meshes.reduce((s, m) => s + f(m) * m.inst, 0);
  return {file: nome, size: buf.byteLength, glb: g.glb, generator: (j.asset || {}).generator || "", version: (j.asset || {}).version || "",
    extensions: j.extensionsUsed || [], meshes, materials, textures, rig,
    face: {shapes, arkitFound, visFound}, anims: (j.animations || []).map((a, i) => a.name || "anim_" + i),
    totals: {meshes: meshes.reduce((s, m) => s + m.inst, 0), tris: sum(m => m.tris), verts: sum(m => m.verts), draws: sum(m => m.prims)}};
}

// ---------------------------------------------------------------- desenho da ficha (estilo da Galeria)
const css = document.createElement("style");
css.textContent = `
.ficha{padding-bottom:120px}
.ficha .f-head{display:flex;align-items:flex-end;justify-content:space-between;gap:30px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:50px;margin-bottom:26px}
.ficha h2{font-size:clamp(34px,4.6vw,60px);font-weight:900;text-transform:uppercase;line-height:1;letter-spacing:-.02em;margin-top:12px}
.ficha h2 span{color:var(--yolk)}
.ficha .f-info{display:flex;flex-wrap:wrap;gap:8px 22px;font-size:13px;color:var(--muted)}
.ficha .f-info b{color:var(--text);font-weight:600}
.ficha .f-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;margin-bottom:34px}
.ficha .f-stat{background:var(--bg-2);padding:20px 22px}
.ficha .f-stat .k{font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.ficha .f-stat .v{font-size:34px;font-weight:900;letter-spacing:-.02em;line-height:1.15;margin-top:6px}
.ficha .f-stat.hl .v{color:var(--yolk)}
.ficha .f-stat .s{font-size:12px;color:var(--muted);margin-top:2px}
.ficha .f-blk{margin-bottom:34px}
.ficha .f-blk h3{display:flex;align-items:baseline;gap:12px;font-size:13px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--yolk);margin-bottom:12px}
.ficha .f-blk h3 i{font-style:normal;color:var(--yolk-dark);font-size:11px}
.ficha .f-two{display:grid;grid-template-columns:minmax(0,1fr);gap:34px}
.ficha .f-two>div{min-width:0}
.ficha td.mono{min-width:240px;overflow-wrap:anywhere;word-break:normal}
.ficha td.idx{min-width:0;width:48px;white-space:nowrap}
.ficha .f-tbl{overflow:auto;border:1px solid var(--line);border-top:3px solid var(--yolk);border-radius:var(--radius);background:var(--bg-2)}
.ficha table{width:100%;border-collapse:collapse;font-size:14px}
.ficha th,.ficha td{text-align:left;padding:11px 14px;border-bottom:1px solid var(--line);vertical-align:top}
.ficha th{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
.ficha td.n,.ficha th.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.ficha tbody tr:last-child td{border-bottom:0}
.ficha tbody tr:hover td{background:rgba(var(--a1),.04)}
.ficha .mono{font-family:ui-monospace,Consolas,monospace;font-size:13px;word-break:break-all}
.ficha .hint{font-size:12px;color:var(--muted)}
.ficha .tag{display:inline-block;font-size:11px;padding:2px 9px;margin:2px 4px 2px 0;border:1px solid var(--line);border-radius:20px;color:var(--text-soft,#CFC7B4);white-space:nowrap}
.ficha .tag.y{border-color:rgba(var(--a1),.45);color:var(--yolk)}
.ficha .tag.ok{border-color:rgba(91,212,122,.45);color:var(--ok,#5BD47A)}
.ficha .tag.fail{border-color:rgba(255,107,94,.4);color:var(--fail,#FF6B5E);opacity:.8}
.ficha .tag.warn{border-color:rgba(255,181,71,.45);color:var(--warn,#FFB547)}
.ficha .f-rig{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-top:3px solid var(--yolk);border-radius:var(--radius);overflow:hidden}
.ficha .f-col{background:var(--bg-2);padding:22px}
.ficha .f-col .e{font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}
.ficha .f-col h4{font-size:18px;font-weight:800;margin-top:4px}
.ficha .big{font-size:44px;font-weight:900;color:var(--yolk);line-height:1.1;margin:8px 0}
.ficha .big small{font-size:16px;color:var(--muted);font-weight:600;margin-left:4px}
.ficha dl{display:grid;grid-template-columns:1fr auto;gap:6px 14px;font-size:13px}
.ficha dt{color:var(--muted)} .ficha dd{text-align:right;font-weight:600}
.ficha .meter{height:6px;border-radius:6px;background:rgba(255,255,255,.07);overflow:hidden;margin-bottom:12px}
.ficha .meter i{display:block;height:100%;background:var(--yolk)}
.ficha .chips{max-height:150px;overflow:auto}
.ficha .empty{padding:20px;color:var(--muted);font-size:14px}
.ficha .f-load{padding:30px 0;color:var(--muted)}
@media (max-width:960px){.ficha .f-stats{grid-template-columns:repeat(2,1fr)}.ficha .f-two,.ficha .f-rig{grid-template-columns:1fr}}
`;
document.head.appendChild(css);

function render(el, r){
  if(!el) return;
  const maxRes = r.textures.reduce((m, t) => Math.max(m, t.w, t.h), 0);
  const yes = L("sim","yes"), no = L("não","no"), rg = r.rig, fc = r.face;
  const stats = [
    [L("Triângulos","Triangles"), fmt(r.totals.tris), L("poly count do jogo","in-game poly count"), true],
    [L("Vértices","Vertices"), fmt(r.totals.verts), ""],
    [L("Malhas","Meshes"), fmt(r.totals.meshes), L(`${fmt(r.totals.draws)} draw call(s)`,`${fmt(r.totals.draws)} draw call(s)`)],
    [L("Materiais","Materials"), fmt(r.materials.length), L("≈ draw calls","≈ draw calls")],
    [L("Texturas","Textures"), fmt(r.textures.length), maxRes ? L("maior: ","largest: ") + maxRes + " px" : ""],
    [L("Ossos","Bones"), fmt(rg.bones), rg.bones ? (rg.humanoid ? L("rig humanoide","humanoid rig") : L("rig genérico","generic rig")) : L("sem rig","no rig"), rg.bones > 0],
    [L("Blend shapes","Blend shapes"), fmt(fc.shapes.length), `ARKit ${fc.arkitFound.length}/52 · ${L("visemas","visemes")} ${fc.visFound.length}/15`, fc.shapes.length > 0],
    [L("Animações","Animations"), fmt(r.anims.length), r.anims.slice(0, 3).join(", ")]
  ].map(([k, v, s, hl]) => `<div class="f-stat${hl ? " hl" : ""}"><div class="k">${k}</div><div class="v">${v}</div><div class="s">${esc(s)}</div></div>`).join("");

  const tMeshes = r.meshes.length ? `<table><thead><tr><th>${L("Malha","Mesh")}</th><th class="n">${L("Triângulos","Triangles")}</th><th class="n">${L("Vértices","Vertices")}</th><th>UV</th><th>${L("Materiais","Materials")}</th><th class="n">Blend shapes</th><th>Skin</th></tr></thead><tbody>` +
    r.meshes.map(m => `<tr><td>${esc(m.name)}${m.inst > 1 ? ` <span class="tag">×${m.inst}</span>` : ""}</td><td class="n">${fmt(m.tris)}</td><td class="n">${fmt(m.verts)}</td>` +
      `<td>${m.uvSets ? `<span class="tag ok">${m.uvSets} ${m.uvSets > 1 ? L("canais","sets") : L("canal","set")}</span>` : `<span class="tag fail">${L("sem UV","no UV")}</span>`}</td>` +
      `<td>${m.mats.map(x => `<span class="tag">${esc(x)}</span>`).join("") || "—"}</td><td class="n">${m.shapes.length || "—"}</td><td>${m.skinned ? `<span class="tag y">${yes}</span>` : "—"}</td></tr>`).join("") + `</tbody></table>`
    : `<div class="empty">${L("Nenhuma malha encontrada.","No mesh found.")}</div>`;

  const tMats = r.materials.length ? `<table><thead><tr><th>#</th><th>${L("Material","Material")}</th><th>${L("Texturas ligadas","Linked textures")}</th><th class="n">${L("Usado por","Used by")}</th></tr></thead><tbody>` +
    r.materials.map((m, i) => `<tr><td class="mono idx">${String(i+1).padStart(2,"0")}</td><td>${esc(m.name)}${m.alpha !== "OPAQUE" ? ` <span class="tag warn">${m.alpha}</span>` : ""}${m.double ? ` <span class="tag">2 ${L("lados","sided")}</span>` : ""}</td>` +
      `<td>${m.tex.map(s => `<span class="tag y">${esc(r.textures[s].map)}</span>`).join("") || `<span class="hint">${L("nenhuma","none")}</span>`}</td><td class="n">${m.users} ${L(m.users === 1 ? "malha" : "malhas", m.users === 1 ? "mesh" : "meshes")}</td></tr>`).join("") + `</tbody></table>`
    : `<div class="empty">${L("Nenhum material encontrado.","No material found.")}</div>`;

  const tTex = r.textures.length ? `<table><thead><tr><th>${L("Arquivo","File")}</th><th>${L("Mapa","Map")}</th><th class="n">${L("Resolução","Resolution")}</th><th>${L("Pot. de 2","Power of 2")}</th><th>${L("Formato","Format")}</th><th>${L("Origem","Source")}</th><th class="n">${L("Tamanho","Size")}</th></tr></thead><tbody>` +
    r.textures.map(t => `<tr><td class="mono">${esc(t.file)}${t.mats.length ? `<div class="hint">${esc(t.mats.join(", "))}</div>` : ""}</td><td>${esc(t.slots.join(", ") || "—")}</td>` +
      `<td class="n">${t.w ? t.w + " × " + t.h : "?"}</td><td>${t.w ? (isPOT(t.w) && isPOT(t.h) ? `<span class="tag ok">${yes}</span>` : `<span class="tag fail">${no}</span>`) : "—"}</td>` +
      `<td>${esc(t.fmtImg || "—")}</td><td>${t.source === "emb" ? `<span class="tag ok">${L("embutida","embedded")}</span>` : `<span class="tag warn">${L("externa","external")}</span>`}</td><td class="n">${t.bytes ? mb(t.bytes) : "—"}</td></tr>`).join("") + `</tbody></table>`
    : `<div class="empty">${L("Nenhuma textura no arquivo.","No textures in the file.")}</div>`;

  const arkMiss = ARKIT.filter(n => !fc.arkitFound.includes(n));
  const visMiss = VISEMES.map(v => v[0]).filter(n => !fc.visFound.includes(n));
  const chips = (f, m) => f.map(n => `<span class="tag ok">${n}</span>`).join("") + m.map(n => `<span class="tag fail">${n}</span>`).join("");
  const rigHtml =
    `<div class="f-col"><span class="e">${L("Esqueleto","Skeleton")}</span><h4>Rig</h4><div class="big">${rg.bones}<small>${L("ossos","bones")}</small></div>
      <dl><dt>${L("Malhas com skin","Skinned meshes")}</dt><dd>${rg.skinned}</dd><dt>${L("Máx. influências/vértice","Max influences/vertex")}</dt><dd>${!rg.skinned ? "—" : rg.infLidas ? rg.maxInf : L("? (Draco)","? (Draco)")}</dd>
      <dt>${L("Vértices sem peso","Unweighted vertices")}</dt><dd>${!rg.skinned ? "—" : rg.infLidas ? fmt(rg.unweighted) : L("? (Draco)","? (Draco)")}</dd><dt>${L("Humanoide","Humanoid")}</dt><dd>${rg.humanoid ? yes : no}${rg.mixamo ? " · Mixamo" : ""}</dd>
      <dt>Bind pose</dt><dd>${rg.bindPose ? yes : no}</dd><dt>${L("Raiz","Root")}</dt><dd>${esc(rg.roots.slice(0, 2).join(", ") || "—")}</dd><dt>${L("Animações","Animations")}</dt><dd>${r.anims.length}</dd></dl></div>` +
    `<div class="f-col"><span class="e">${L("Rosto · captura facial","Face · facial capture")}</span><h4>ARKit</h4><div class="big">${fc.arkitFound.length}<small>/52</small></div>
      <div class="meter"><i style="width:${fc.arkitFound.length/52*100}%"></i></div>
      ${fc.shapes.length ? `<div class="chips">${chips(fc.arkitFound, arkMiss)}</div>` : `<p class="hint">${L("Nenhum blend shape no arquivo.","No blend shapes in the file.")}</p>`}</div>` +
    `<div class="f-col"><span class="e">${L("Boca · lip sync","Mouth · lip sync")}</span><h4>${L("Visemas","Visemes")}</h4><div class="big">${fc.visFound.length}<small>/15</small></div>
      <div class="meter"><i style="width:${fc.visFound.length/15*100}%"></i></div>
      ${fc.shapes.length ? `<div class="chips">${chips(fc.visFound.map(v => "viseme_" + v), visMiss.map(v => "viseme_" + v))}</div>` : `<p class="hint">${L("Padrão Oculus/Meta: viseme_sil, viseme_PP, viseme_FF…","Oculus/Meta standard: viseme_sil, viseme_PP, viseme_FF…")}</p>`}
      ${fc.shapes.length > fc.arkitFound.length + fc.visFound.length ? `<p class="hint" style="margin-top:10px">${L("Outros blend shapes","Other blend shapes")}: ${fc.shapes.length - fc.arkitFound.length - fc.visFound.length}</p>` : ""}</div>`;

  el.innerHTML =
    `<div class="f-head"><div><span class="eyebrow">${L("Ficha técnica","Tech sheet")}</span><h2>${L("Dados do <span>modelo</span>","Model <span>data</span>")}</h2></div>
      <div class="f-info"><span>${L("Arquivo","File")} <b>${esc(r.file)}</b></span><span>${L("Formato","Format")} <b>${r.glb ? "GLB" : "glTF"} ${esc(r.version)}</b></span>
      <span>${L("Tamanho","Size")} <b>${mb(r.size)}</b></span>${r.generator ? `<span>${L("Exportado por","Exported by")} <b>${esc(r.generator)}</b></span>` : ""}
      ${r.extensions.length ? `<span>${L("Extensões","Extensions")} <b>${esc(r.extensions.join(", "))}</b></span>` : ""}</div></div>
     <div class="f-stats">${stats}</div>
     <div class="f-blk"><h3><i>01</i>${L("Malhas","Meshes")}</h3><div class="f-tbl">${tMeshes}</div></div>
     <div class="f-blk f-two"><div><h3><i>02</i>${L("Materiais","Materials")}</h3><div class="f-tbl">${tMats}</div></div>
       <div><h3><i>03</i>${L("Texturas","Textures")}</h3><div class="f-tbl">${tTex}</div></div></div>
     <div class="f-blk"><h3><i>04</i>${L("Rig e rosto","Rig & face")}</h3><div class="f-rig">${rigHtml}</div></div>`;
}

// ---------------------------------------------------------------- FBX → GLB (three.js), igual ao Validador FBX
async function fbxParaGlb(file, tex){
  const THREE = await import("three");
  const {FBXLoader} = await import("three/addons/loaders/FBXLoader.js");
  const {TGALoader} = await import("three/addons/loaders/TGALoader.js");
  const {GLTFExporter} = await import("three/addons/exporters/GLTFExporter.js");
  const manager = new THREE.LoadingManager(), temp = [], nomes = new Map();
  manager.setURLModifier(url => {
    if(/^(blob|data):/.test(url)) return url;
    const f = tex && tex.get(baseName(decodeURIComponent(url)).toLowerCase());
    if(f){ const u = URL.createObjectURL(f); temp.push(u); nomes.set(u, f.name); return u; }
    return url;
  });
  manager.addHandler(/\.tga$/i, new TGALoader(manager));
  let started = false; manager.onStart = () => { started = true; };
  const done = new Promise(res => { manager.onLoad = res; });
  const obj = new FBXLoader(manager).parse(await file.arrayBuffer(), "");
  if(started) await Promise.race([done, new Promise(r => setTimeout(r, 10000))]);
  const ok = t => t && t.isTexture && t.image && (t.image.width || t.image.data) ? t : null;
  const pbr = new Map();
  const toStd = m => {
    if(pbr.has(m)) return pbr.get(m);
    const s = new THREE.MeshStandardMaterial({name: m.name, color: m.color ? m.color.clone() : new THREE.Color(1,1,1), map: ok(m.map),
      normalMap: ok(m.normalMap), aoMap: ok(m.aoMap), alphaMap: ok(m.alphaMap), transparent: !!m.transparent, opacity: m.opacity ?? 1, side: m.side,
      metalness: 0, roughness: m.shininess !== undefined ? Math.min(1, Math.sqrt(2 / (m.shininess + 2))) : 0.8});
    if(s.map) s.color.setRGB(1, 1, 1);
    if(m.emissiveMap && ok(m.emissiveMap)){ s.emissiveMap = m.emissiveMap; s.emissive.setRGB(1, 1, 1); }
    else if(m.emissive && (m.emissiveIntensity ?? 1) > 0) s.emissive.copy(m.emissive).multiplyScalar(Math.min(m.emissiveIntensity ?? 1, 1));
    pbr.set(m, s); return s;
  };
  obj.traverse(o => { if(o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(toStd) : toStd(o.material); });
  // nome original do arquivo de textura (o FBX guarda o caminho) → vai para o GLB
  for(const s of pbr.values()) for(const k of ["map","normalMap","aoMap","alphaMap","emissiveMap"]){
    const t = s[k]; if(!t) continue;
    const src = (t.image && (t.image.currentSrc || t.image.src)) || "";
    if(nomes.has(src)) t.name = nomes.get(src);      // textura externa: nome do arquivo arrastado
    // embutida: fica o nome do nó de textura do FBX
  }
  // escala 100× do FBX → achatada na geometria, blend shapes e animações
  const uni = v => Math.abs(v.x - v.y) <= 1e-6 * Math.abs(v.x) && Math.abs(v.x - v.z) <= 1e-6 * Math.abs(v.x) && v.x !== 0;
  const accPai = new Map(), escOrig = new Map();
  (function achatar(n, a0){
    accPai.set(n.name, a0); n.position.multiplyScalar(a0);
    let a = a0;
    if(uni(n.scale)){ escOrig.set(n.name, n.scale.x); a = a0 * n.scale.x; n.scale.set(1, 1, 1); }
    if(n.isMesh && a !== 1){
      n.geometry = n.geometry.clone(); n.geometry.scale(a, a, a);
      for(const m of n.geometry.morphAttributes.position || []){ for(let i = 0; i < m.array.length; i++) m.array[i] *= a; m.needsUpdate = true; }
    }
    n.children.forEach(c => achatar(c, a));
  })(obj, 1);
  for(const clip of obj.animations || []) for(const tr of clip.tracks){
    const i = tr.name.lastIndexOf("."), no = tr.name.slice(0, i), prop = tr.name.slice(i + 1);
    if(prop === "position" && accPai.has(no)){ const k = accPai.get(no); for(let q = 0; q < tr.values.length; q++) tr.values[q] *= k; }
    if(prop === "scale" && escOrig.has(no)){ const k = escOrig.get(no); for(let q = 0; q < tr.values.length; q++) tr.values[q] /= k; }
  }
  obj.updateMatrixWorld(true);
  const skinned = []; obj.traverse(o => { if(o.isSkinnedMesh) skinned.push(o); });
  for(const o of skinned){
    const m = o.matrix.clone(), lin = new THREE.Matrix4().extractRotation(m), s = new THREE.Vector3().setFromMatrixScale(m);
    lin.scale(s);
    o.geometry.applyMatrix4(m);
    for(const a of o.geometry.morphAttributes.position || []) a.applyMatrix4(o.geometry.morphTargetsRelative ? lin : m);
    o.position.set(0,0,0); o.quaternion.identity(); o.scale.set(1,1,1);
    o.updateMatrixWorld(true); o.skeleton.calculateInverses(); o.bind(o.skeleton, o.matrixWorld);
  }
  const glb = await new GLTFExporter().parseAsync(obj, {binary:true, animations: obj.animations || [], onlyVisible:true, maxTextureSize:4096});
  temp.forEach(u => URL.revokeObjectURL(u));
  return new Blob([glb], {type:"model/gltf-binary"});
}

window.Ficha3D = {analisar, render, fbxParaGlb};
})();
