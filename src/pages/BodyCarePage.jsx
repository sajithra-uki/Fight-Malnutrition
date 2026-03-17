import React, { useState } from 'react'
import { Heart, Activity, CheckCircle, X, User, Phone, Mail, Zap } from 'lucide-react'
import { bodyCarePlans } from '../data/products'
import { toast } from 'sonner'

const BMI_RANGES = [
  { max:18.5, label:'Underweight',   color:'#60a5fa', bg:'rgba(96,165,250,.08)',   hint:'Consider our Weight Gain Program' },
  { max:25,   label:'Normal weight', color:'#22c55e', bg:'rgba(34,197,94,.08)',    hint:'Keep up the great work!' },
  { max:30,   label:'Overweight',    color:'#fbbf24', bg:'rgba(251,191,36,.08)',   hint:'Try our Immune Boost Plan' },
  { max:Infinity, label:'Obese',     color:'#f87171', bg:'rgba(248,113,113,.08)',  hint:'Please consult a healthcare professional' },
]
const DIFF = { Beginner:'#22c55e', Intermediate:'#fbbf24', Advanced:'#f97316', Medical:'#f87171' }
const inp = { width:'100%', padding:'10px 12px', background:'#0d0d0d', border:'1px solid #1f1f1f', borderRadius:9, color:'#f5f5f5', fontSize:13.5, outline:'none', boxSizing:'border-box' }
const onF = e => e.target.style.borderColor='#16a34a'
const onB = e => e.target.style.borderColor='#1f1f1f'

export default function BodyCarePage() {
  const [bmi, setBmi]           = useState({ weight:'', height:'' })
  const [bmiResult, setBmiResult] = useState(null)
  const [enrollPlan, setEnroll] = useState(null)
  const [form, setForm]         = useState({ name:'', email:'', phone:'', goal:'' })
  const [submitting, setSub]    = useState(false)

  const calcBMI = e => {
    e.preventDefault()
    const w = parseFloat(bmi.weight), h = parseFloat(bmi.height)/100
    if (!w || !h) { toast.error('Enter valid values.'); return }
    const val = (w/(h*h)).toFixed(1)
    setBmiResult({ val, ...BMI_RANGES.find(r => val < r.max) })
    toast.success('BMI calculated!')
  }

  const handleEnroll = async e => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone) { toast.error('Fill in all fields.'); return }
    setSub(true)
    await new Promise(r => setTimeout(r,1000))
    setSub(false); setEnroll(null)
    setForm({ name:'', email:'', phone:'', goal:'' })
    toast.success(`Enrolled in ${enrollPlan.title}! We'll contact you soon. 💚`)
  }

  return (
    <div style={{ minHeight:'100vh', background:'#080808' }}>
      <section style={{ background:'radial-gradient(ellipse at 50% 0%,#0a2010,#080808 70%)', borderBottom:'1px solid rgba(22,163,74,.2)', padding:'60px 24px 50px', textAlign:'center' }}>
        <div style={{ width:64, height:64, background:'linear-gradient(135deg,#0a2010,#0f2f18)', border:'1px solid #16a34a44', borderRadius:16, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px' }}>
          <Heart size={30} style={{ color:'#22c55e' }} />
        </div>
        <h1 style={{ fontSize:36, fontWeight:900, color:'#fff', margin:'0 0 10px' }}>Body Care & <span className="gradient-text">Nutrition Plans</span></h1>
        <p style={{ color:'#4b5563', maxWidth:480, margin:'0 auto', fontSize:14, lineHeight:1.8 }}>Personalised plans using traditional Sri Lankan nutrition and Ayurvedic wisdom.</p>
      </section>

      <section style={{ padding:'52px 24px' }}>
        <div style={{ maxWidth:460, margin:'0 auto', background:'linear-gradient(145deg,#111,#0d0d0d)', border:'1px solid #1a1a1a', borderRadius:16, padding:'28px 26px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:22 }}>
            <div style={{ width:38, height:38, background:'rgba(22,163,74,.12)', border:'1px solid rgba(22,163,74,.2)', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Activity size={19} style={{ color:'#22c55e' }} />
            </div>
            <div>
              <h2 style={{ fontSize:16, fontWeight:700, color:'#f5f5f5', margin:0 }}>BMI Calculator</h2>
              <p style={{ fontSize:11.5, color:'#374151', margin:0 }}>Find your ideal nutrition plan</p>
            </div>
          </div>
          <form onSubmit={calcBMI} style={{ display:'flex', flexDirection:'column', gap:13 }}>
            {[['Weight (kg)','weight','65'],['Height (cm)','height','170']].map(([label,key,ph]) => (
              <div key={key}>
                <label style={{ display:'block', color:'#9ca3af', fontSize:12.5, marginBottom:5, fontWeight:500 }}>{label}</label>
                <input type="number" value={bmi[key]} onChange={e => setBmi({...bmi,[key]:e.target.value})} placeholder={ph} style={inp} onFocus={onF} onBlur={onB}/>
              </div>
            ))}
            <button type="submit" style={{ background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'12px 0', borderRadius:9, border:'none', cursor:'pointer', fontWeight:700, fontSize:14 }}>
              <Zap size={14} style={{ display:'inline', marginRight:6, verticalAlign:'middle' }}/>Calculate BMI
            </button>
          </form>
          {bmiResult && (
            <div style={{ marginTop:20, padding:'16px 18px', background:bmiResult.bg, border:`1px solid ${bmiResult.color}33`, borderRadius:11, textAlign:'center' }}>
              <div style={{ fontSize:44, fontWeight:900, color:bmiResult.color, lineHeight:1, marginBottom:3 }}>{bmiResult.val}</div>
              <div style={{ fontWeight:700, color:bmiResult.color, fontSize:14, marginBottom:3 }}>{bmiResult.label}</div>
              <div style={{ color:'#4b5563', fontSize:12.5 }}>💡 {bmiResult.hint}</div>
            </div>
          )}
        </div>
      </section>

      <div className="divider" style={{ margin:'0 24px' }} />

      <section style={{ padding:'60px 24px', maxWidth:1280, margin:'0 auto' }}>
        <div style={{ textAlign:'center', marginBottom:44 }}>
          <span style={{ background:'rgba(22,163,74,.1)', border:'1px solid rgba(22,163,74,.25)', color:'#22c55e', fontSize:11, padding:'4px 13px', borderRadius:999, fontWeight:600, letterSpacing:1, textTransform:'uppercase' }}>Wellness Programs</span>
          <h2 style={{ fontSize:28, fontWeight:800, color:'#f5f5f5', margin:'12px 0 0' }}>Choose Your Plan</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:20 }}>
          {bodyCarePlans.map((plan,i) => (
            <div key={plan.id} className={`card-hover fade-up delay-${i+1}`} style={{ background:'linear-gradient(180deg,#111,#0d0d0d)', border:'1px solid #1a1a1a', borderRadius:14, overflow:'hidden' }}>
              <div style={{ position:'relative', height:155, overflow:'hidden' }}>
                <img src={plan.image} alt={plan.title} style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform .4s' }}
                  onMouseEnter={e => e.target.style.transform='scale(1.06)'} onMouseLeave={e => e.target.style.transform='scale(1)'}
                  onError={e => e.target.style.display='none'}/>
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(transparent 40%,rgba(0,0,0,.65))' }} />
                <span style={{ position:'absolute', bottom:10, left:11, background:(DIFF[plan.difficulty]||'#22c55e')+'22', border:`1px solid ${(DIFF[plan.difficulty]||'#22c55e')}55`, color:DIFF[plan.difficulty]||'#22c55e', fontSize:11, padding:'3px 9px', borderRadius:999, fontWeight:600 }}>{plan.difficulty}</span>
              </div>
              <div style={{ padding:'16px 16px 18px' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:7 }}>
                  <h3 style={{ fontWeight:800, fontSize:15.5, color:'#f5f5f5', margin:0, flex:1 }}>{plan.title}</h3>
                  <span style={{ background:'rgba(34,197,94,.12)', color:'#22c55e', fontSize:12, padding:'2px 9px', borderRadius:999, fontWeight:700, border:'1px solid rgba(34,197,94,.2)', whiteSpace:'nowrap', marginLeft:8 }}>RS {plan.price.toLocaleString()}</span>
                </div>
                <p style={{ fontSize:12.5, color:'#4b5563', margin:'0 0 12px', lineHeight:1.6 }}>{plan.description}</p>
                <div style={{ display:'flex', gap:12, fontSize:12, color:'#374151', marginBottom:12, padding:'6px 10px', background:'#0a0a0a', borderRadius:7 }}>
                  <span>⏱ {plan.duration}</span><span>🔥 {plan.calories}</span>
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:5, marginBottom:14 }}>
                  {plan.features.map((f,j) => (
                    <div key={j} style={{ display:'flex', alignItems:'center', gap:7, fontSize:12.5, color:'#6b7280' }}>
                      <CheckCircle size={12} style={{ color:'#22c55e', flexShrink:0 }}/>{f}
                    </div>
                  ))}
                </div>
                <button onClick={() => setEnroll(plan)} style={{ width:'100%', background:'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'10px 0', borderRadius:9, border:'none', cursor:'pointer', fontSize:13.5, fontWeight:700 }}>
                  Enroll Now →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {enrollPlan && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.88)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000, padding:20, backdropFilter:'blur(6px)' }}>
          <div style={{ background:'linear-gradient(145deg,#111,#0d0d0d)', border:'1px solid rgba(22,163,74,.3)', borderRadius:16, padding:'30px 26px', width:'100%', maxWidth:420, position:'relative' }}>
            <button onClick={() => setEnroll(null)} style={{ position:'absolute', top:13, right:13, background:'#1a1a1a', border:'1px solid #222', color:'#6b7280', cursor:'pointer', borderRadius:7, width:28, height:28, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <X size={15}/>
            </button>
            <h2 style={{ color:'#f5f5f5', fontSize:16, fontWeight:800, margin:'0 0 4px' }}>{enrollPlan.title}</h2>
            <p style={{ color:'#374151', fontSize:12.5, margin:'0 0 18px' }}>RS {enrollPlan.price.toLocaleString()} · {enrollPlan.duration}</p>
            <form onSubmit={handleEnroll} style={{ display:'flex', flexDirection:'column', gap:13 }}>
              {[[User,'Full Name','name','text','Kasun Perera'],[Mail,'Email','email','email','your@email.com'],[Phone,'Phone','phone','text','077 123 4567']].map(([Icon,label,key,type,ph]) => (
                <div key={key}>
                  <label style={{ display:'flex', alignItems:'center', gap:5, color:'#6b7280', fontSize:12, marginBottom:5, fontWeight:500 }}>
                    <span style={{ color:'#16a34a' }}><Icon size={12}/></span>{label}
                  </label>
                  <input type={type} value={form[key]} onChange={e => setForm({...form,[key]:e.target.value})} placeholder={ph} style={inp} onFocus={onF} onBlur={onB}/>
                </div>
              ))}
              <div>
                <label style={{ display:'block', color:'#6b7280', fontSize:12, marginBottom:5, fontWeight:500 }}>Health Goal (optional)</label>
                <textarea value={form.goal} onChange={e => setForm({...form,goal:e.target.value})} placeholder="e.g. Gain 5kg in 2 months…" rows={3} style={{...inp,resize:'vertical',fontFamily:'inherit'}} onFocus={onF} onBlur={onB}/>
              </div>
              <button type="submit" disabled={submitting} style={{ background:submitting?'#14532d':'linear-gradient(135deg,#16a34a,#15803d)', color:'#fff', padding:'12px 0', borderRadius:9, border:'none', cursor:submitting?'not-allowed':'pointer', fontWeight:700, fontSize:14 }}>
                {submitting?'Enrolling…':`Enroll · RS ${enrollPlan.price.toLocaleString()}`}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
