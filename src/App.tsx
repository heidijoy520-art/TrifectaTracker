import { useState, useEffect } from "react";

const C = {
  heds: { label:"hEDS", full:"Hypermobile EDS",                  color:"#6d28d9", bg:"#f5f3ff", light:"#ede9fe", border:"#a78bfa" },
  pots: { label:"POTS", full:"Postural Orthostatic Tachycardia", color:"#0369a1", bg:"#eff6ff", light:"#dbeafe", border:"#93c5fd" },
  mcas: { label:"MCAS", full:"Mast Cell Activation Syndrome",    color:"#b45309", bg:"#fffbeb", light:"#fef3c7", border:"#fcd34d" },
};

const ZONE_COLORS = {
  "heds":"#6d28d9","pots":"#0369a1","mcas":"#b45309",
  "heds+pots":"#4338ca","heds+mcas":"#92400e","mcas+pots":"#155e75","heds+mcas+pots":"#374151",
};

const BASE = [
  {id:"h1",  c:["heds"], t:"Joint hypermobility (Beighton ≥5)"},
  {id:"h2",  c:["heds"], t:"Chronic widespread pain"},
  {id:"h3",  c:["heds"], t:"Soft, velvety, or stretchy skin"},
  {id:"h4",  c:["heds"], t:"Easy bruising"},
  {id:"h5",  c:["heds"], t:"Atrophic or widened scarring"},
  {id:"h6",  c:["heds"], t:"Recurrent joint dislocations/subluxations"},
  {id:"h7",  c:["heds"], t:"Chronic joint clicking or popping"},
  {id:"h8",  c:["heds"], t:"Recurrent sprains / soft tissue injuries"},
  {id:"h9",  c:["heds"], t:"Pelvic floor dysfunction / prolapse"},
  {id:"h10", c:["heds"], t:"Hernias (inguinal, umbilical, hiatal)"},
  {id:"h11", c:["heds"], t:"TMJ / jaw dysfunction"},
  {id:"h12", c:["heds"], t:"Scoliosis or spinal curvature"},
  {id:"h13", c:["heds"], t:"Poor proprioception / clumsiness"},
  {id:"h14", c:["heds"], t:"Hyperextensible / double-jointed fingers"},
  {id:"h15", c:["heds"], t:"Chronic low back or neck pain"},
  {id:"h16", c:["heds"], t:"Piezogenic papules on heels"},
  {id:"h17", c:["heds"], t:"Sensory processing differences"},
  {id:"h18", c:["heds"], t:"Dyspraxia / coordination disorder"},
  {id:"h19", c:["heds"], t:"Pen/grip fatigue (writing difficulty)"},
  {id:"h20", c:["heds"], t:"Delayed motor milestones (childhood)"},
  {id:"h21", c:["heds"], t:"High pain tolerance masking injury"},
  {id:"h22", c:["heds"], t:"Needs movement to regulate (ND overlap)"},
  {id:"p1",  c:["pots"], t:"HR increase ≥30 bpm on standing"},
  {id:"p2",  c:["pots"], t:"Lightheadedness on standing"},
  {id:"p3",  c:["pots"], t:"Fainting (syncope)"},
  {id:"p4",  c:["pots"], t:"Palpitations / racing heart"},
  {id:"p5",  c:["pots"], t:"Exercise intolerance / PEM"},
  {id:"p6",  c:["pots"], t:"Brain fog / cognitive slowing"},
  {id:"p7",  c:["pots"], t:"Nausea, especially upright"},
  {id:"p8",  c:["pots"], t:"Extreme fatigue unrelieved by sleep"},
  {id:"p9",  c:["pots"], t:"Heat intolerance / overheating"},
  {id:"p10", c:["pots"], t:"Cold/clammy hands and feet"},
  {id:"p11", c:["pots"], t:"Blood pooling / mottled legs"},
  {id:"p12", c:["pots"], t:"Tremulousness / shakiness"},
  {id:"p13", c:["pots"], t:"Shortness of breath without exertion"},
  {id:"p14", c:["pots"], t:"Chest discomfort or pressure"},
  {id:"p15", c:["pots"], t:"Gastroparesis / slow gastric emptying"},
  {id:"p16", c:["pots"], t:"Excessive thirst / salt cravings"},
  {id:"p17", c:["pots"], t:"Difficulty sustaining upright sitting"},
  {id:"p18", c:["pots"], t:"Non-restorative sleep"},
  {id:"p19", c:["pots"], t:"Attention difficulties (mimics ADHD)"},
  {id:"p20", c:["pots"], t:"Panic-like episodes (no psych trigger)"},
  {id:"p21", c:["pots"], t:"Sensory overload worsening with fatigue"},
  {id:"p22", c:["pots"], t:"Post-meal crash / heaviness"},
  {id:"m1",  c:["mcas"], t:"Hives (urticaria)"},
  {id:"m2",  c:["mcas"], t:"Angioedema (face, lips, throat swelling)"},
  {id:"m3",  c:["mcas"], t:"Skin flushing (face, neck, chest)"},
  {id:"m4",  c:["mcas"], t:"Itching without rash"},
  {id:"m5",  c:["mcas"], t:"Anaphylaxis or near-anaphylaxis"},
  {id:"m6",  c:["mcas"], t:"GI cramping, bloating, diarrhea"},
  {id:"m7",  c:["mcas"], t:"Food reactions without positive allergy test"},
  {id:"m8",  c:["mcas"], t:"Chemical / fragrance sensitivity"},
  {id:"m9",  c:["mcas"], t:"Drug or supplement hypersensitivity"},
  {id:"m10", c:["mcas"], t:"Interstitial cystitis / bladder irritation"},
  {id:"m11", c:["mcas"], t:"Chronic sinusitis or rhinitis"},
  {id:"m12", c:["mcas"], t:"Throat clearing / tightness"},
  {id:"m13", c:["mcas"], t:"Migraines triggered by food or scents"},
  {id:"m14", c:["mcas"], t:"Bone pain / early osteoporosis"},
  {id:"m15", c:["mcas"], t:"Dermographism (skin writing)"},
  {id:"m16", c:["mcas"], t:"Sensory-triggered reactions (light/sound)"},
  {id:"m17", c:["mcas"], t:"Emotional stress triggers reactions"},
  {id:"m18", c:["mcas"], t:"Extreme smell sensitivity"},
  {id:"m19", c:["mcas"], t:"Cyclic episodes with no clear pattern"},
  {id:"m20", c:["mcas"], t:"Temperature change reactions (hot/cold)"},
  {id:"hp1", c:["heds","pots"], t:"Dysautonomia / ANS dysfunction"},
  {id:"hp2", c:["heds","pots"], t:"Small fiber neuropathy (burning/tingling)"},
  {id:"hp3", c:["heds","pots"], t:"Orthostatic headache"},
  {id:"hp4", c:["heds","pots"], t:"Fatigue worsening with posture"},
  {id:"hm1", c:["heds","mcas"], t:"Reactive / hypersensitive skin"},
  {id:"hm2", c:["heds","mcas"], t:"Delayed wound healing"},
  {id:"hm3", c:["heds","mcas"], t:"Joint inflammation mimicking arthritis"},
  {id:"pm1", c:["pots","mcas"], t:"Tachycardia triggered by mast cell events"},
  {id:"pm2", c:["pots","mcas"], t:"Flushing with heart rate surge"},
  {id:"pm3", c:["pots","mcas"], t:"Severe GI dysmotility"},
  {id:"pm4", c:["pots","mcas"], t:"Anaphylaxis-associated hypotension"},
  {id:"a1",  c:["heds","pots","mcas"], t:"Flares without single clear cause"},
  {id:"a2",  c:["heds","pots","mcas"], t:"Atypical / treatment-resistant responses"},
  {id:"a3",  c:["heds","pots","mcas"], t:"History of misdiagnosis or dismissal"},
  {id:"a4",  c:["heds","pots","mcas"], t:"Multi-system widespread inflammation"},
];

const GROUPS = [
  {key:"heds",      label:"hEDS Only",   color:"#6d28d9", bg:"#f5f3ff", filter:s=>s.c.length===1&&s.c[0]==="heds"},
  {key:"pots",      label:"POTS Only",   color:"#0369a1", bg:"#eff6ff", filter:s=>s.c.length===1&&s.c[0]==="pots"},
  {key:"mcas",      label:"MCAS Only",   color:"#b45309", bg:"#fffbeb", filter:s=>s.c.length===1&&s.c[0]==="mcas"},
  {key:"heds+pots", label:"hEDS + POTS", color:"#4338ca", bg:"#eef2ff", filter:s=>zk(s)==="heds+pots"},
  {key:"heds+mcas", label:"hEDS + MCAS", color:"#92400e", bg:"#fff7ed", filter:s=>zk(s)==="heds+mcas"},
  {key:"mcas+pots", label:"POTS + MCAS", color:"#155e75", bg:"#f0fdff", filter:s=>zk(s)==="mcas+pots"},
  {key:"all",       label:"All Three",   color:"#374151", bg:"#f9fafb", filter:s=>s.c.length===3},
];

function zk(s) { return [...s.c].sort().join("+"); }

const SK = "trifecta-v5";
function load() {
  try { const r = localStorage.getItem(SK); return r ? JSON.parse(r) : null; } catch { return null; }
}
function persist(d, cu) {
  try { localStorage.setItem(SK, JSON.stringify({d, cu, at: new Date().toISOString()})); return true; }
  catch { return false; }
}

// ── Checkbox ──────────────────────────────────────────────────────────────────
function CB({checked, onChange, color}) {
  return (
    <div onClick={e=>{e.stopPropagation();onChange();}} style={{
      width:20,height:20,borderRadius:5,flexShrink:0,cursor:"pointer",userSelect:"none",
      border:`2px solid ${checked?color:"#d1d5db"}`,
      background:checked?color:"#fff",
      display:"flex",alignItems:"center",justifyContent:"center",
      transition:"all 0.1s",
    }}>
      {checked&&<svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <path d="M1.5 5.5L4.5 8.5L9.5 2.5" stroke="white" strokeWidth="2.2"
          strokeLinecap="round" strokeLinejoin="round"/>
      </svg>}
    </div>
  );
}

// ── Shared Venn geometry ──────────────────────────────────────────────────────
const VENN = {
  W:560, H:500, R:152, cx:280, cy:215, ox:86, oy:48,
  get ctr() { return {
    heds:{x:this.cx-this.ox, y:this.cy-this.oy},
    pots:{x:this.cx+this.ox, y:this.cy-this.oy},
    mcas:{x:this.cx,         y:this.cy+this.oy+52},
  }; },
  ZC: {
    "heds":{x:124,y:167},"pots":{x:436,y:167},
    "mcas":{x:280,y:388},"heds+pots":{x:280,y:88},
    "heds+mcas":{x:158,y:307},"mcas+pots":{x:402,y:307},
    "heds+mcas+pots":{x:280,y:229},
  },
  BS:22, GAP:4, COLS:4,
};

function vennBadges(activeSym, symD) {
  const byZone = {};
  activeSym.forEach((s,i)=>{
    const key = zk(s)==="heds+pots+mcas"?"heds+mcas+pots":zk(s);
    if(!byZone[key]) byZone[key]=[];
    byZone[key].push({s,num:i+1});
  });
  function positions(zone,n){
    const o=VENN.ZC[zone]; if(!o) return [];
    const cols=Math.min(n,VENN.COLS),rows=Math.ceil(n/VENN.COLS);
    const tw=cols*VENN.BS+(cols-1)*VENN.GAP, th=rows*VENN.BS+(rows-1)*VENN.GAP;
    const sx=o.x-tw/2, sy=o.y-th/2;
    return Array.from({length:n},(_,i)=>({
      x:sx+(i%VENN.COLS)*(VENN.BS+VENN.GAP)+VENN.BS/2,
      y:sy+Math.floor(i/VENN.COLS)*(VENN.BS+VENN.GAP)+VENN.BS/2,
    }));
  }
  return {byZone, positions};
}

// ── Venn SVG React component ──────────────────────────────────────────────────
function Venn({syms, data}) {
  const {ctr} = VENN;
  const {byZone, positions} = vennBadges(syms, data);
  return (
    <svg viewBox={`0 0 ${VENN.W} ${VENN.H}`} style={{width:"100%",height:"auto",display:"block"}}>
      <rect width={VENN.W} height={VENN.H} fill="#fff" rx="10"/>
      {Object.entries(ctr).map(([k,p])=>(
        <circle key={k} cx={p.x} cy={p.y} r={VENN.R} fill={C[k].color+"15"} stroke={C[k].color} strokeWidth="2.5"/>
      ))}
      <text x={ctr.heds.x-58} y={ctr.heds.y-VENN.R+20} textAnchor="middle" fontSize="17" fontWeight="800" fill="#6d28d9" fontFamily="system-ui,sans-serif">hEDS</text>
      <text x={ctr.pots.x+58} y={ctr.pots.y-VENN.R+20} textAnchor="middle" fontSize="17" fontWeight="800" fill="#0369a1" fontFamily="system-ui,sans-serif">POTS</text>
      <text x={ctr.mcas.x}    y={ctr.mcas.y+VENN.R-14} textAnchor="middle" fontSize="17" fontWeight="800" fill="#b45309" fontFamily="system-ui,sans-serif">MCAS</text>
      {Object.entries(byZone).map(([zone,items])=>{
        const color=ZONE_COLORS[zone]||"#374151";
        const pos=positions(zone,items.length);
        return items.map(({s,num},i)=>{
          const p=pos[i]; if(!p) return null;
          const d=data[s.id]||{};
          const cur=d.current, past=d.past;
          return (
            <g key={s.id}>
              {cur&&past&&<><circle cx={p.x} cy={p.y} r={VENN.BS/2} fill={color}/><circle cx={p.x} cy={p.y} r={VENN.BS/2-3} fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="2.5,2"/></>}
              {cur&&!past&&<circle cx={p.x} cy={p.y} r={VENN.BS/2} fill={color}/>}
              {past&&!cur&&<circle cx={p.x} cy={p.y} r={VENN.BS/2} fill="white" stroke={color} strokeWidth="2.5" strokeDasharray="3,2"/>}
              {!cur&&!past&&<circle cx={p.x} cy={p.y} r={VENN.BS/2} fill="white" stroke={color} strokeWidth="1.5"/>}
              <text x={p.x} y={p.y+4} textAnchor="middle" dominantBaseline="middle" fontSize="10" fontWeight="700" fill={cur?"#fff":color} fontFamily="system-ui,sans-serif">{num}</text>
              {d.known&&<text x={p.x+VENN.BS/2-2} y={p.y-VENN.BS/2+5} fontSize="8" fill="#047857" fontWeight="900" fontFamily="system-ui,sans-serif" textAnchor="middle">✓</text>}
              {d.suspected&&!d.known&&<text x={p.x+VENN.BS/2-2} y={p.y-VENN.BS/2+5} fontSize="9" fill="#f59e0b" fontWeight="900" fontFamily="system-ui,sans-serif" textAnchor="middle">?</text>}
            </g>
          );
        });
      })}
      {syms.length===0&&<text x={VENN.cx} y={VENN.cy} textAnchor="middle" fontSize="13" fill="#9ca3af" fontFamily="system-ui,sans-serif">Mark symptoms in checklist to see them here</text>}
    </svg>
  );
}

// ── In-app Report View ────────────────────────────────────────────────────────
function ReportView({activeSym, symD, onClose}) {
  const date = new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});

  const BK_EXAMPLES = [
    {label:"Current",  fill:true,  dash:false, inner:false},
    {label:"Past",     fill:false, dash:true,  inner:false},
    {label:"Both",     fill:true,  dash:false, inner:true},
    {label:"Noted",    fill:false, dash:false, inner:false},
  ];

  return (
    <div style={{
      position:"fixed",inset:0,background:"#fff",zIndex:100,
      overflowY:"auto",WebkitOverflowScrolling:"touch",
      fontFamily:"system-ui,-apple-system,sans-serif",color:"#1e293b",
    }}>
      {/* Sticky top bar */}
      <div style={{
        position:"sticky",top:0,zIndex:10,background:"#fff",
        borderBottom:"2px solid #e2e8f0",padding:"10px 16px",
        display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,
      }}>
        <div>
          <div style={{fontSize:15,fontWeight:800,color:"#111827"}}>Trifecta Symptom Report</div>
          <div style={{fontSize:11,color:"#64748b"}}>{date} · {activeSym.length} symptoms marked</div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
          <div style={{fontSize:11,color:"#6b7280",background:"#f1f5f9",borderRadius:8,padding:"6px 10px",lineHeight:1.5}}>
            📱 <strong>To save:</strong> take a screenshot, or use your browser's Share → Print
          </div>
          <button onClick={onClose} style={{
            padding:"7px 16px",borderRadius:8,border:"2px solid #e2e8f0",
            background:"#f8fafc",color:"#374151",cursor:"pointer",
            fontSize:13,fontWeight:600,flexShrink:0,
          }}>← Back</button>
        </div>
      </div>

      <div style={{maxWidth:800,margin:"0 auto",padding:"20px 16px 40px"}}>

        {/* Summary stats */}
        <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:24}}>
          {["heds","pots","mcas"].map(k=>(
            <div key={k} style={{
              padding:"8px 16px",borderRadius:10,
              background:C[k].light,border:`1.5px solid ${C[k].border}`,
              textAlign:"center",
            }}>
              <div style={{fontSize:20,fontWeight:800,color:C[k].color}}>{activeSym.filter(s=>s.c.includes(k)).length}</div>
              <div style={{fontSize:11,fontWeight:700,color:C[k].color}}>{C[k].label} symptoms</div>
            </div>
          ))}
          <div style={{
            padding:"8px 16px",borderRadius:10,
            background:"#f1f5f9",border:"1.5px solid #cbd5e1",textAlign:"center",
          }}>
            <div style={{fontSize:20,fontWeight:800,color:"#374151"}}>{activeSym.filter(s=>s.c.length>1).length}</div>
            <div style={{fontSize:11,fontWeight:700,color:"#374151"}}>Overlap symptoms</div>
          </div>
        </div>

        {/* Venn diagram */}
        <div style={{
          background:"#f8fafc",border:"1.5px solid #e2e8f0",
          borderRadius:14,padding:16,marginBottom:20,
        }}>
          <div style={{fontSize:14,fontWeight:700,color:"#374151",marginBottom:12}}>
            Symptom Overlap Map
          </div>
          <Venn syms={activeSym} data={symD}/>

          {/* Badge key */}
          <div style={{marginTop:14,paddingTop:12,borderTop:"1px solid #e2e8f0"}}>
            <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",color:"#64748b",marginBottom:8}}>
              Badge key — numbers match symptom list below
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px 20px",marginBottom:10}}>
              {BK_EXAMPLES.map(({label,fill,dash,inner},i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:8,fontSize:12,color:"#374151"}}>
                  <svg width={22} height={22} style={{flexShrink:0}}>
                    {fill&&!inner&&<circle cx={11} cy={11} r={10} fill="#6d28d9"/>}
                    {!fill&&dash&&<circle cx={11} cy={11} r={10} fill="white" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="3,2"/>}
                    {fill&&inner&&<><circle cx={11} cy={11} r={10} fill="#6d28d9"/><circle cx={11} cy={11} r={7} fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="2.5,2"/></>}
                    {!fill&&!dash&&<circle cx={11} cy={11} r={10} fill="white" stroke="#6d28d9" strokeWidth="1.5"/>}
                    <text x={11} y={15} textAnchor="middle" fontSize="10" fill={fill?"white":"#6d28d9"} fontWeight="700" fontFamily="system-ui,sans-serif">{i+1}</text>
                  </svg>
                  {label==="Current"&&"Filled = Current"}
                  {label==="Past"&&"Dashed ring = Past"}
                  {label==="Both"&&"Filled + inner ring = Both"}
                  {label==="Noted"&&"Thin ring = Noted only"}
                </div>
              ))}
            </div>
            <div style={{fontSize:11,color:"#64748b"}}>
              <span style={{color:"#047857",fontWeight:900}}>✓</span> superscript = Known &nbsp;&nbsp;
              <span style={{color:"#f59e0b",fontWeight:900}}>?</span> superscript = Suspected
            </div>
            <div style={{display:"flex",gap:14,marginTop:8,flexWrap:"wrap"}}>
              {Object.entries(C).map(([k,v])=>(
                <span key={k} style={{display:"flex",alignItems:"center",gap:5,fontSize:12}}>
                  <span style={{width:10,height:10,borderRadius:"50%",background:v.color,display:"inline-block"}}/>
                  <strong style={{color:v.color}}>{v.label}</strong>
                </span>
              ))}
              <span style={{display:"flex",alignItems:"center",gap:5,fontSize:12}}>
                <span style={{width:10,height:10,borderRadius:"50%",background:"#4338ca",display:"inline-block"}}/>
                <strong style={{color:"#4338ca"}}>Overlap</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Symptom table */}
        <div style={{fontSize:14,fontWeight:700,color:"#374151",marginBottom:12}}>
          Marked Symptoms — Detail
        </div>

        {/* Column headers */}
        <div style={{
          display:"grid",gridTemplateColumns:"1fr 68px 54px 64px 84px",
          background:"#f1f5f9",padding:"7px 12px",borderRadius:"8px 8px 0 0",
          fontSize:10,fontWeight:700,color:"#64748b",
          textTransform:"uppercase",letterSpacing:"0.05em",
          border:"1.5px solid #e2e8f0",borderBottom:"none",
        }}>
          <div>Symptom</div>
          <div style={{textAlign:"center"}}>Current</div>
          <div style={{textAlign:"center"}}>Past</div>
          <div style={{textAlign:"center"}}>Known</div>
          <div style={{textAlign:"center"}}>Suspected</div>
        </div>

        {GROUPS.map(grp=>{
          const syms = activeSym.filter(grp.filter);
          if(!syms.length) return null;
          return (
            <div key={grp.key}>
              {/* Section label */}
              <div style={{
                padding:"6px 12px",
                background:grp.bg,
                borderLeft:`3px solid ${grp.color}`,
                borderRight:"1.5px solid #e2e8f0",
                borderTop:"1.5px solid #e2e8f0",
                fontSize:12,fontWeight:700,color:grp.color,
              }}>{grp.label}</div>

              {syms.map((sym,i)=>{
                const d=symD[sym.id]||{};
                const num=activeSym.indexOf(sym)+1;
                const col=grp.color;
                const chk=(v)=>v
                  ? <span style={{color:"#047857",fontSize:16,fontWeight:900}}>✓</span>
                  : <span style={{color:"#d1d5db",fontSize:14}}>—</span>;
                return (
                  <div key={sym.id} style={{
                    display:"grid",gridTemplateColumns:"1fr 68px 54px 64px 84px",
                    padding:"9px 12px",alignItems:"center",
                    background:i%2===0?"#fff":grp.bg+"55",
                    borderLeft:"1.5px solid #e2e8f0",
                    borderRight:"1.5px solid #e2e8f0",
                    borderTop:"1px solid #f1f5f9",
                  }}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:8,paddingRight:8}}>
                      <div style={{
                        width:20,height:20,borderRadius:"50%",flexShrink:0,marginTop:1,
                        background:d.current?col:"#fff",
                        border:`2px solid ${col}`,
                        display:"flex",alignItems:"center",justifyContent:"center",
                        fontSize:10,fontWeight:800,color:d.current?"#fff":col,
                      }}>{num}</div>
                      <span style={{fontSize:13,lineHeight:1.45,color:"#1e293b",fontWeight:d.current||d.past?600:400}}>
                        {sym.t}
                        {sym.custom&&<span style={{marginLeft:6,fontSize:9,padding:"1px 5px",borderRadius:4,background:C.mcas.light,color:C.mcas.color,border:`1px solid ${C.mcas.border}`}}>custom</span>}
                      </span>
                    </div>
                    <div style={{textAlign:"center"}}>{chk(d.current)}</div>
                    <div style={{textAlign:"center"}}>{chk(d.past)}</div>
                    <div style={{textAlign:"center"}}>{chk(d.known)}</div>
                    <div style={{textAlign:"center"}}>{chk(d.suspected)}</div>
                  </div>
                );
              })}
            </div>
          );
        })}

        <div style={{
          borderRadius:"0 0 8px 8px",border:"1.5px solid #e2e8f0",borderTop:"none",
          height:1,marginBottom:24,
        }}/>

        {/* Disclaimer */}
        <div style={{
          fontSize:11,color:"#94a3b8",lineHeight:1.7,
          padding:"12px 16px",background:"#f8fafc",
          borderRadius:8,border:"1px solid #e2e8f0",
        }}>
          <strong>Note:</strong> This report reflects self-reported symptoms only and is not a medical diagnosis.
          It is intended to support a conversation with a qualified healthcare provider.
          Generated {date} using the Trifecta Symptom Tracker.
        </div>

        {/* Screenshot reminder */}
        <div style={{
          marginTop:16,padding:"14px 16px",background:"#f0fdf4",
          borderRadius:8,border:"1px solid #86efac",
          fontSize:13,color:"#166534",lineHeight:1.6,
        }}>
          <strong>📱 To save this report on your phone:</strong><br/>
          Take a screenshot of each section — or use your browser's <strong>Share button → Print → Save as PDF</strong>.
          You can scroll through the whole report and capture everything.
        </div>

        <button onClick={onClose} style={{
          display:"block",width:"100%",marginTop:20,
          padding:"12px",borderRadius:10,border:"2px solid #e2e8f0",
          background:"#f8fafc",color:"#374151",cursor:"pointer",
          fontSize:15,fontWeight:700,
        }}>← Back to Tracker</button>
      </div>
    </div>
  );
}

// ── Main app ──────────────────────────────────────────────────────────────────
export default function App() {
  const saved = load();
  const [symD,  setSymD]  = useState(saved?.d  || {});
  const [cust,  setCust]  = useState(saved?.cu || []);
  const [view,  setView]  = useState("checklist");
  const [zoom,  setZoom]  = useState(1);
  const [report,setReport]= useState(false);
  const [msg,   setMsg]   = useState(saved?.at
    ? `Saved ${new Date(saved.at).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}` : "");

  const [cText, setCText] = useState("");
  const [cC,    setCC]    = useState({heds:false,pots:false,mcas:false});
  const [cCur,  setCCur]  = useState(false);
  const [cPast, setCPast] = useState(false);
  const [cKnow, setCKnow] = useState(false);
  const [cSusp, setCSusp] = useState(false);

  useEffect(()=>{ persist(symD, cust); }, [symD, cust]);

  const allSyms   = [...BASE, ...cust];
  const activeSym = allSyms.filter(s=>{
    const d=symD[s.id]; return d&&(d.current||d.past||d.known||d.suspected);
  });

  function toggle(id, field) {
    setSymD(prev=>{
      const row=prev[id]||{current:false,past:false,known:false,suspected:false};
      return {...prev,[id]:{...row,[field]:!row[field]}};
    });
  }

  function doSave() {
    const ok=persist(symD,cust);
    setMsg(ok?`Saved ${new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}`:"Save failed");
  }

  function addCustom() {
    const conds=Object.keys(cC).filter(k=>cC[k]);
    if(!cText.trim()||!conds.length) return;
    const id=`cx_${Date.now()}`;
    setCust(prev=>[...prev,{id,c:conds,t:cText.trim(),custom:true}]);
    setSymD(prev=>({...prev,[id]:{current:cCur,past:cPast,known:cKnow,suspected:cSusp}}));
    setCText(""); setCC({heds:false,pots:false,mcas:false});
    setCCur(false); setCPast(false); setCKnow(false); setCSusp(false);
  }

  const statFor=k=>activeSym.filter(s=>s.c.includes(k)).length;

  // Show report overlay
  if (report) {
    return <ReportView activeSym={activeSym} symD={symD} onClose={()=>setReport(false)}/>;
  }

  return (
    <div style={{minHeight:"100vh",background:"#f1f5f9",fontFamily:"system-ui,-apple-system,sans-serif",color:"#111827"}}>

      {/* ── Header ── */}
      <div style={{background:"#fff",borderBottom:"2px solid #e2e8f0",padding:"12px 16px",position:"sticky",top:0,zIndex:20}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
          <div>
            <div style={{fontSize:19,fontWeight:800,color:"#111827"}}>Trifecta Symptom Tracker</div>
            <div style={{fontSize:11,color:"#64748b",marginTop:1}}>
              hEDS · POTS · MCAS &nbsp;·&nbsp; {activeSym.length} symptom{activeSym.length!==1?"s":""} marked
              {msg&&<span style={{marginLeft:10,color:"#10b981",fontWeight:600}}>✓ {msg}</span>}
            </div>
          </div>
          <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap"}}>
            {["heds","pots","mcas"].map(k=>(
              <span key={k} style={{padding:"3px 11px",borderRadius:20,fontSize:12,fontWeight:700,background:C[k].light,color:C[k].color,border:`1.5px solid ${C[k].border}`}}>{C[k].label} {statFor(k)}</span>
            ))}
            <div style={{width:1,height:26,background:"#e2e8f0"}}/>
            {[["checklist","☑ Checklist"],["venn","◉ Venn"]].map(([v,l])=>(
              <button key={v} onClick={()=>setView(v)} style={{
                padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:600,
                border:view===v?"2px solid #6d28d9":"2px solid #e2e8f0",
                background:view===v?"#f5f3ff":"#fff",color:view===v?"#6d28d9":"#374151",
              }}>{l}</button>
            ))}
            <button onClick={doSave} style={{padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:600,border:"2px solid #10b981",background:"#f0fdf4",color:"#047857"}}>💾 Save</button>
            <button
              onClick={()=>{ if(activeSym.length===0){alert("Mark some symptoms first, then view your report.");return;} setReport(true); }}
              style={{padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:13,fontWeight:600,border:"2px solid #6d28d9",background:"#6d28d9",color:"#fff"}}
            >📋 View Report</button>
          </div>
        </div>
      </div>

      {/* ══ CHECKLIST ══ */}
      {view==="checklist"&&(
        <div style={{maxWidth:980,margin:"0 auto",padding:"20px 14px"}}>
          {GROUPS.map(grp=>{
            const syms=allSyms.filter(grp.filter);
            if(!syms.length) return null;
            const nA=syms.filter(s=>{const d=symD[s.id];return d&&(d.current||d.past||d.known||d.suspected);}).length;
            return (
              <div key={grp.key} style={{marginBottom:22,borderRadius:12,overflow:"hidden",border:"1.5px solid #e2e8f0",boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 16px",background:`linear-gradient(135deg,${grp.bg},#fff)`,borderBottom:`2px solid ${grp.color}22`}}>
                  <div style={{display:"flex",alignItems:"center",gap:9}}>
                    <div style={{width:11,height:11,borderRadius:"50%",background:grp.color}}/>
                    <span style={{fontSize:15,fontWeight:700,color:grp.color}}>{grp.label}</span>
                  </div>
                  <span style={{fontSize:12,fontWeight:600,padding:"2px 10px",borderRadius:20,color:nA>0?grp.color:"#9ca3af",background:nA>0?grp.bg:"#f9fafb",border:`1px solid ${nA>0?grp.color+"44":"#e5e7eb"}`}}>{nA}/{syms.length}</span>
                </div>
                <div style={{overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 64px 54px 64px 88px",minWidth:460,padding:"5px 14px",background:"#f8fafc",borderBottom:"1px solid #e2e8f0",fontSize:10,fontWeight:700,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.05em"}}>
                    <div style={{paddingLeft:2}}>Symptom</div>
                    <div style={{textAlign:"center"}}>Current</div>
                    <div style={{textAlign:"center"}}>Past</div>
                    <div style={{textAlign:"center"}}>Known</div>
                    <div style={{textAlign:"center"}}>Suspected</div>
                  </div>
                  {syms.map((sym,i)=>{
                    const d=symD[sym.id]||{current:false,past:false,known:false,suspected:false};
                    const active=d.current||d.past||d.known||d.suspected;
                    return (
                      <div key={sym.id} style={{display:"grid",gridTemplateColumns:"1fr 64px 54px 64px 88px",minWidth:460,padding:"9px 14px",alignItems:"center",background:active?grp.bg:i%2===0?"#fff":"#fafafa",borderBottom:i<syms.length-1?"1px solid #f1f5f9":"none"}}>
                        <div style={{fontSize:14,lineHeight:1.45,paddingRight:8,paddingLeft:2,color:active?"#111827":"#374151",fontWeight:active?600:400}}>
                          {sym.t}
                          {sym.custom&&<span style={{marginLeft:7,fontSize:9,padding:"1px 5px",borderRadius:4,background:C.mcas.light,color:C.mcas.color,border:`1px solid ${C.mcas.border}`}}>custom</span>}
                        </div>
                        {[{f:"current",col:"#6d28d9"},{f:"past",col:"#475569"},{f:"known",col:"#047857"},{f:"suspected",col:"#b45309"}].map(({f,col})=>(
                          <div key={f} style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
                            <CB checked={!!d[f]} onChange={()=>toggle(sym.id,f)} color={col}/>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Add custom */}
          <div style={{borderRadius:12,border:"2px dashed #cbd5e1",background:"#fff",padding:"20px",marginTop:8}}>
            <div style={{fontSize:15,fontWeight:700,color:"#374151",marginBottom:14}}>+ Add a symptom not on this list</div>
            <input value={cText} onChange={e=>setCText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addCustom()}
              placeholder="Describe your symptom…"
              style={{width:"100%",boxSizing:"border-box",fontSize:14,border:"1.5px solid #d1d5db",borderRadius:8,padding:"9px 12px",outline:"none",fontFamily:"inherit",color:"#111827",marginBottom:12}}/>
            <div style={{display:"flex",flexWrap:"wrap",gap:16,alignItems:"flex-start"}}>
              <div>
                <div style={{fontSize:10,fontWeight:700,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:7}}>Condition(s) *</div>
                <div style={{display:"flex",gap:7}}>
                  {Object.keys(C).map(k=>(
                    <div key={k} onClick={()=>setCC(p=>({...p,[k]:!p[k]}))} style={{padding:"5px 14px",borderRadius:20,cursor:"pointer",userSelect:"none",fontSize:13,fontWeight:700,background:cC[k]?C[k].bg:"#f3f4f6",border:`2px solid ${cC[k]?C[k].color:"#e5e7eb"}`,color:cC[k]?C[k].color:"#6b7280"}}>{C[k].label}</div>
                  ))}
                </div>
              </div>
              <div>
                <div style={{fontSize:10,fontWeight:700,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:7}}>Timing</div>
                <div style={{display:"flex",gap:12}}>
                  <label style={{display:"flex",alignItems:"center",gap:7,cursor:"pointer",fontSize:14}}><CB checked={cCur}  onChange={()=>setCCur(p=>!p)}  color="#6d28d9"/> Current</label>
                  <label style={{display:"flex",alignItems:"center",gap:7,cursor:"pointer",fontSize:14}}><CB checked={cPast} onChange={()=>setCPast(p=>!p)} color="#475569"/> Past</label>
                </div>
              </div>
              <div>
                <div style={{fontSize:10,fontWeight:700,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:7}}>Status</div>
                <div style={{display:"flex",gap:12}}>
                  <label style={{display:"flex",alignItems:"center",gap:7,cursor:"pointer",fontSize:14}}><CB checked={cKnow} onChange={()=>setCKnow(p=>!p)} color="#047857"/> Known</label>
                  <label style={{display:"flex",alignItems:"center",gap:7,cursor:"pointer",fontSize:14}}><CB checked={cSusp} onChange={()=>setCSusp(p=>!p)} color="#b45309"/> Suspected</label>
                </div>
              </div>
              <button onClick={addCustom} style={{alignSelf:"flex-end",padding:"8px 20px",borderRadius:8,background:"#1e293b",border:"none",color:"#fff",fontSize:14,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Add Symptom</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ VENN ══ */}
      {view==="venn"&&(
        <div style={{maxWidth:1200,margin:"0 auto",padding:"16px 14px"}}>
          <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:14,flexWrap:"wrap"}}>
            <span style={{fontSize:13,fontWeight:600,color:"#374151"}}>Zoom:</span>
            {[0.7,0.85,1,1.2,1.4].map(z=>(
              <button key={z} onClick={()=>setZoom(z)} style={{padding:"4px 11px",borderRadius:6,cursor:"pointer",fontSize:13,border:zoom===z?"2px solid #6d28d9":"1.5px solid #e2e8f0",background:zoom===z?"#f5f3ff":"#fff",color:zoom===z?"#6d28d9":"#374151",fontWeight:zoom===z?700:400}}>{Math.round(z*100)}%</button>
            ))}
            <span style={{fontSize:12,color:"#64748b",marginLeft:6}}>{activeSym.length} symptom{activeSym.length!==1?"s":""} mapped</span>
          </div>
          <div style={{display:"flex",gap:18,alignItems:"flex-start",flexWrap:"wrap"}}>
            <div style={{flex:"0 0 auto",width:"min(560px,100%)",background:"#fff",borderRadius:14,border:"1.5px solid #e2e8f0",boxShadow:"0 2px 8px rgba(0,0,0,0.07)",overflow:"hidden"}}>
              <div style={{transform:`scale(${zoom})`,transformOrigin:"top left",width:zoom<1?`${Math.round(100/zoom)}%`:"100%"}}>
                <Venn syms={activeSym} data={symD}/>
              </div>
            </div>
            <div style={{flex:"1 1 280px",background:"#fff",borderRadius:14,border:"1.5px solid #e2e8f0",boxShadow:"0 2px 8px rgba(0,0,0,0.07)",padding:18,display:"flex",flexDirection:"column",gap:12,maxHeight:580}}>
              <div style={{background:"#f8fafc",borderRadius:8,border:"1px solid #e2e8f0",padding:"11px 13px",flexShrink:0}}>
                <div style={{fontSize:10,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",color:"#64748b",marginBottom:9}}>Badge key</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px 16px"}}>
                  {[
                    {label:"Current symptom",fill:true,dash:false,inner:false},
                    {label:"Past symptom",fill:false,dash:true,inner:false},
                    {label:"Current + past",fill:true,dash:false,inner:true},
                    {label:"Noted only",fill:false,dash:false,inner:false},
                  ].map(({label,fill,dash,inner},i)=>(
                    <div key={i} style={{display:"flex",alignItems:"center",gap:7,fontSize:12,color:"#374151"}}>
                      <svg width={22} height={22} style={{flexShrink:0}}>
                        {fill&&!inner&&<circle cx={11} cy={11} r={10} fill="#6d28d9"/>}
                        {!fill&&dash&&<circle cx={11} cy={11} r={10} fill="white" stroke="#6d28d9" strokeWidth="2.5" strokeDasharray="3,2"/>}
                        {fill&&inner&&<><circle cx={11} cy={11} r={10} fill="#6d28d9"/><circle cx={11} cy={11} r={7} fill="none" stroke="white" strokeWidth="1.5" strokeDasharray="2.5,2"/></>}
                        {!fill&&!dash&&<circle cx={11} cy={11} r={10} fill="white" stroke="#6d28d9" strokeWidth="1.5"/>}
                        <text x={11} y={15} textAnchor="middle" fontSize="10" fill={fill?"white":"#6d28d9"} fontWeight="700" fontFamily="system-ui,sans-serif">{i+1}</text>
                      </svg>
                      <span style={{lineHeight:1.3}}>{label}</span>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:14,marginTop:9,paddingTop:9,borderTop:"1px solid #e2e8f0",flexWrap:"wrap"}}>
                  <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#047857"}}><span style={{fontWeight:900}}>✓</span> Known</div>
                  <div style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:"#b45309"}}><span style={{fontWeight:900}}>?</span> Suspected</div>
                </div>
                <div style={{display:"flex",gap:12,marginTop:9,paddingTop:9,borderTop:"1px solid #e2e8f0",flexWrap:"wrap"}}>
                  {Object.entries(C).map(([k,v])=>(
                    <div key={k} style={{display:"flex",alignItems:"center",gap:5,fontSize:12}}>
                      <div style={{width:10,height:10,borderRadius:"50%",background:v.color}}/>
                      <span style={{fontWeight:700,color:v.color}}>{v.label}</span>
                    </div>
                  ))}
                  <div style={{display:"flex",alignItems:"center",gap:5,fontSize:12}}>
                    <div style={{width:10,height:10,borderRadius:"50%",background:"#4338ca"}}/>
                    <span style={{fontWeight:700,color:"#4338ca"}}>Overlap</span>
                  </div>
                </div>
              </div>
              <div style={{fontSize:12,fontWeight:700,color:"#374151",flexShrink:0}}>Symptom key — numbers match diagram</div>
              {activeSym.length===0?(
                <div style={{fontSize:13,color:"#9ca3af"}}>No symptoms marked yet.</div>
              ):(
                <div style={{overflowY:"auto",flex:1,display:"flex",flexDirection:"column",gap:3}}>
                  {activeSym.map((s,i)=>{
                    const d=symD[s.id]||{};
                    const col=s.c.length===1?C[s.c[0]].color:s.c.length===3?"#374151":"#4338ca";
                    const tags=[d.current&&"Current",d.past&&"Past",d.known&&"Known",d.suspected&&"Suspected"].filter(Boolean);
                    return (
                      <div key={s.id} style={{display:"flex",gap:8,alignItems:"flex-start",padding:"6px 8px",borderRadius:7,background:i%2===0?"#f8fafc":"#fff",border:"1px solid #f1f5f9"}}>
                        <div style={{width:24,height:24,borderRadius:"50%",flexShrink:0,background:d.current?col:"white",border:`2px solid ${col}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:d.current?"#fff":col}}>{i+1}</div>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontSize:13,color:"#111827",lineHeight:1.35,fontWeight:d.current||d.past?600:400}}>
                            {s.t}{s.custom&&<span style={{marginLeft:6,fontSize:9,padding:"1px 5px",borderRadius:4,background:C.mcas.light,color:C.mcas.color,border:`1px solid ${C.mcas.border}`}}>custom</span>}
                          </div>
                          <div style={{display:"flex",gap:4,marginTop:3,flexWrap:"wrap"}}>
                            {s.c.map(k=>(
                              <span key={k} style={{fontSize:10,padding:"1px 6px",borderRadius:10,background:C[k].light,color:C[k].color,fontWeight:600}}>{C[k].label}</span>
                            ))}
                            {tags.map(t=>(
                              <span key={t} style={{fontSize:10,padding:"1px 6px",borderRadius:10,background:"#f3f4f6",color:"#6b7280"}}>{t}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
