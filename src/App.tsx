import { useState } from 'react'

const phones = ['8840227146', '9336014234'] as const
const wa = 'https://wa.me/918840227146?text=' + encodeURIComponent('Hello Water Saver, I am interested in your water tank controller. Please share more information.')
const tel = `tel:+91${phones[0]}`
const links = [['Home','home'],['Problems','problems'],['Solutions','solutions'],['Our Models','models'],['Contact Us','contact']]
const wrap = 'mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14'
const buttonBase = 'min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-extrabold transition-colors'
const button = `inline-flex ${buttonBase}`
const blueStyle = 'bg-[#258be8] text-[#08182e] hover:bg-[#65baff]'
const blue = `${button} ${blueStyle}`
const line = `${button} border border-white/30 bg-[#101d35]/50 hover:bg-[#243c5c]`
const green = `${button} bg-[#25d366] text-[#082517] hover:bg-[#65e891]`
const muted = 'text-[#b9c5d5]'
const title = 'text-3xl font-extrabold tracking-[-.045em] sm:text-[44px] sm:leading-[1.13]'
const section = 'py-14 sm:py-[76px]'
const paths = {
  drop:'M12 2C9 7 5 10.4 5 15a7 7 0 0 0 14 0c0-4.6-4-8-7-13Z M8 15a4 4 0 0 0 4 4',
  arrow:'M4 12h15m-6-6 6 6-6 6',
  bolt:'m13 2-9 12h7l-1 8 10-12h-7l1-8Z',
  wall:'M3 4h18v16H3zM3 9h18M3 15h18M8 4v5m8 0v6m-8 0v5',
  check:'m5 12 4 4L19 6',
  menu:'M4 6h16M4 12h16M4 18h16',
  close:'m6 6 12 12M18 6 6 18',
  phone:'M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2-2-5Z',
  pin:'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
}
function Icon({ name, size = 20 }: { name: keyof typeof paths | 'whatsapp'; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    {name === 'whatsapp' ? <><path d="M8 20.3a9 9 0 1 0-4.2-4.1L2.5 21.5Z"/><path fill="currentColor" stroke="none" d="M8.3 7c-.9 0-1.5.9-1.5 1.8 0 2.9 4.1 7 7.5 7.5 1.2.2 2.7-.7 2.8-1.8 0-.4-.2-.5-.5-.7l-2.1-1c-.3-.1-.5-.1-.7.2l-.8 1c-1.6-.5-3-1.8-3.7-3.2l.7-.8c.2-.2.2-.4.1-.7L9.2 7c-.1-.2-.6 0-.9 0Z"/></> : <path d={paths[name]} />}
  </svg>
}
function Brand() {
  return <a href="#home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-tight"><span className="grid size-9 place-items-center rounded-lg bg-[#258be8] text-[#08182e]"><Icon name="drop" size={22}/></span>Water<span className="-ml-1.5 text-[#68baff]">Saver</span></a>
}
function Label({children}: {children: string}) {
  return <div className="mb-4 flex items-center gap-2.5 text-sm font-extrabold tracking-[.15em] text-[#70beff] uppercase"><span className="h-px w-6 bg-[#70beff]"/>{children}</div>
}
function Photo({name, ext = 'webp', alt, className, hero = false}: {name: string; ext?: string; alt: string; className: string; hero?: boolean}) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={alt} className={`${className} grid place-items-center bg-[#172943] text-sm ${muted}`}>Image unavailable</div> : <img src={`/images/${name}.${ext}`} alt={alt} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} onError={() => setFailed(true)} className={`${className} object-cover`}/>
}
function WhatsApp({children, className = green}: {children: string; className?: string}) {
  return <a className={className} href={wa} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp"/>{children}</a>
}
function NavLinks({onClick}: {onClick?: () => void}) {
  return links.map(([text,id]) => <a key={id} href={`#${id}`} onClick={onClick} className={`flex min-h-11 items-center text-sm font-bold hover:text-white ${id === 'home' ? 'text-[#70beff]' : muted}`}>{text}</a>)
}
function Navbar() {
  const [open,setOpen] = useState(false)
  return <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0c172a]" onKeyDown={e => {if(open && e.key === 'Escape'){setOpen(false);document.getElementById('menu-toggle')?.focus()}}}>
    <div className={`${wrap} flex min-h-[74px] items-center justify-between gap-4`}>
      <Brand/><nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex"><NavLinks/></nav>
      <a href="#contact" className={`${buttonBase} ${blueStyle} hidden lg:inline-flex`}>Contact Us <Icon name="arrow" size={17}/></a>
      <button id="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-lg border border-white/20 lg:hidden"><Icon name={open ? 'close' : 'menu'}/></button>
    </div>
    <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className="absolute inset-x-0 top-full border-y border-white/10 bg-[#0c172a] shadow-xl shadow-black/40 lg:hidden"><div className={`${wrap} py-2`}><NavLinks onClick={() => setOpen(false)}/></div></nav>
  </header>
}
const problems = [
  {image:'overflow',icon:'drop',title:'Water Wastage',alt:'Water cascading from a tank onto a residential rooftop',text:'Precious water goes to waste when tanks overflow.'},
  {image:'damage',icon:'wall',title:'Building Damage',alt:'Damp plaster with peeling paint and seepage stains',text:'Continuous overflow and seepage can damage walls and property.'},
  {image:'pump',icon:'bolt',title:'Electricity Wastage',alt:'Blue residential water pump connected to brass pipes',text:'Unnecessary motor operation can increase electricity consumption.'},
] as const
const modelFeatures = [
  {label:'Motor OFF when tank is full',semi:'Yes',full:'Yes'},
  {label:'Motor ON when tank is low',semi:'Manual',full:'Automatic'},
  {label:'Water overflow prevention',semi:'Yes',full:'Yes'},
  {label:'Automatic operation',semi:'Partial',full:'Yes'},
] as const
const models = [
  {id:'semi',name:'Semi-Automatic',image:'semi-image',alt:'Semi-Automatic Water Saver tank motor controller unit with mains switch, start button, and indicator lights'},
  {id:'full',name:'Fully Automatic',image:'fully-image',alt:'Fully Automatic Water Saver tank motor controller unit with float switch sensor and cable'},
] as const
function ProductCard({id,name,image,alt,index}: (typeof models)[number] & {index: number}) {
  return <article className="group overflow-hidden rounded-xl border border-white/12 bg-[#172943]">
    <div className="relative overflow-hidden border-b border-white/10 bg-[#122139]">
      <span className="absolute left-4 top-4 z-10 rounded border border-white/15 bg-[#0c172a]/85 px-2.5 py-1 text-xs font-bold tracking-widest text-white backdrop-blur-sm">MODEL 0{index}</span>
      <Photo name={image} ext="png" alt={alt} className="aspect-[3/2] w-full transition-transform duration-500 group-hover:scale-[1.03]"/>
    </div>
    <div className="p-5 sm:p-7">
      <h3 className="text-2xl font-extrabold tracking-tight">{name} Water Saver</h3>
      <p className={`mt-2 text-sm ${muted}`}>A {name.toLowerCase()} water tank motor controller for your home.</p>
      <details className="mt-5 rounded-lg border border-white/20">
        <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-extrabold">Explore Product</summary>
        <div className="px-4 pb-4 text-sm leading-relaxed">
          <strong className="text-white">Main features</strong>
          <dl className="mt-2.5 divide-y divide-white/10 border-t border-white/10">
            {modelFeatures.map(feature => {
              const value = feature[id]
              const highlighted = value === 'Yes' || value === 'Automatic'
              return <div key={feature.label} className="flex items-center justify-between gap-3 py-2.5 last:pb-0">
                <dt className={muted}>{feature.label}</dt>
                <dd className={`shrink-0 rounded-md px-2.5 py-0.5 text-xs font-extrabold ${highlighted ? 'bg-[#213c5e] text-[#78c4ff]' : 'bg-white/10 text-[#d6e0ef]'}`}>{value}</dd>
              </div>
            })}
          </dl>
        </div>
      </details>
      <WhatsApp className={`${green} mt-3 w-full`}>Enquire on WhatsApp</WhatsApp>
    </div>
  </article>
}
export default function App() {
  return <>
    <Navbar/>
    <main>
      <section id="home" className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-[#09172c] sm:min-h-[570px] sm:items-center lg:min-h-[clamp(570px,calc(100svh-74px),760px)]">
        <Photo hero name="hero" ext="gif" alt="Water pouring from an overflowing rooftop tank at dusk" className="absolute inset-0 -z-20 h-full w-full object-[80%_center] sm:object-[center_20%]"/>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#081426] via-[#081426]/70 to-transparent sm:bg-gradient-to-r sm:from-[#081426] sm:via-[#081426]/60 sm:to-transparent"/>
        <div className={`${wrap} pb-12 pt-44 sm:py-20`}>
          <Label>Smart Water Tank Controllers</Label>
          <h1 className="max-w-[700px] text-[clamp(2.5rem,6.2vw,5.5rem)] font-extrabold leading-[1.01] tracking-[-.065em]">Don't Let Your<br className="hidden sm:block"/> Water Tank<br className="hidden sm:block"/> <span className="text-[#56adfa]">Overflow!</span></h1>
          <p className="mt-5 font-semibold text-[#d6e0ef] sm:text-lg">Save Water. Save Money. Protect Your Home.</p>
          <div className="mt-7 flex flex-wrap gap-3"><a href="#models" className={blue}>Explore Our Products <Icon name="arrow" size={18}/></a><a href="#contact" className={line}>Contact Us</a></div>
        </div>
      </section>
      <section id="problems" className={`border-t border-white/10 ${section}`}>
        <div className={wrap}><Label>The Problems We See</Label><h2 className={title}>The Hidden Cost of Water Overflow</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">{problems.map(p => <article key={p.image} className="group overflow-hidden rounded-xl border border-white/12 bg-[#172943]">
            <div className="overflow-hidden"><Photo name={p.image} alt={p.alt} className="aspect-[1.82] w-full transition-transform duration-500 group-hover:scale-[1.035]"/></div>
            <div className="p-5"><div className="mb-3 grid size-9 place-items-center rounded-lg bg-[#213c5e] text-[#78c4ff]"><Icon name={p.icon} size={19}/></div><h3 className="text-xl font-extrabold">{p.title}</h3><p className={`mt-2 text-sm leading-relaxed ${muted}`}>{p.text}</p></div>
          </article>)}</div>
        </div>
      </section>
      <section id="solutions" className={`border-y border-white/10 bg-[#172943] ${section}`}>
        <div className={`${wrap} grid items-center gap-8 md:grid-cols-2 lg:gap-14`}>
          <figure><Photo name="solution-panal" ext="png" alt="Rooftop water tank installation paired with an indoor wall-mounted Water Saver controller and pump panel" className="aspect-[1.4] w-full rounded-xl"/><figcaption className={`mt-2 text-sm ${muted}`}>Illustrative rooftop tank and controller installation</figcaption></figure>
          <div><Label>Our Solution</Label><h2 className={title}>One Smart Solution. Better Water Management.</h2><p className={`mt-4 max-w-lg leading-relaxed ${muted}`}>Water Saver helps you manage your water tank more conveniently with reliable motor control solutions.</p>
            <ul className="mt-6 grid gap-3">{['Prevent Water Overflow','Reduce Unnecessary Motor Operation','Better Water Management'].map((text,i) => <li key={text} className="flex items-center gap-3 text-sm font-extrabold sm:text-base"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#213c5e] text-[#78c4ff]"><Icon name={(['drop','bolt','check'] as const)[i]} size={18}/></span>{text}</li>)}</ul>
          </div>
        </div>
      </section>
      <section id="models" className={section}><div className={wrap}><Label>Our Models</Label><h2 className={title}>Choose Your Water Saver</h2><p className={`mt-3 ${muted}`}>Find the right water management solution for your home.</p><div className="mt-8 grid gap-5 md:grid-cols-2">{models.map((model,i) => <ProductCard key={model.name} {...model} index={i+1}/>)}</div></div></section>
      <section id="contact" className={`border-y border-white/10 bg-[#172943] ${section}`}>
        <div className={`${wrap} grid items-center gap-8 md:grid-cols-[1.25fr_1fr]`}>
          <div><Label>Contact Water Saver</Label><h2 className={title}>Ready to Stop Water Overflow?</h2><p className={`mt-4 max-w-lg ${muted}`}>Get in touch with Water Saver for product enquiries, installation and customer support.</p><div className="mt-6 flex flex-wrap gap-3"><a href={tel} className={line}><Icon name="phone"/> Call Now</a><WhatsApp>WhatsApp Enquiry</WhatsApp></div></div>
          <div className="rounded-xl border border-white/15 bg-[#101d35] p-5 sm:p-7">
            <h3 className="text-xl font-extrabold">Water Saver</h3>
            <div className="flex items-start gap-3 text-sm">
              <span className="flex h-11 shrink-0 items-center"><Icon name="phone" size={18}/></span>
              <div className="flex flex-wrap items-center">
                {phones.map((num, i) => (
                  <span key={num} className="inline-flex items-center">
                    <a className="inline-flex min-h-11 items-center hover:underline" href={`tel:+91${num}`}>{num}</a>
                    {i < phones.length - 1 && <span className={`${muted} mr-2`} aria-hidden="true">,</span>}
                  </span>
                ))}
              </div>
            </div>
            <p className={`flex items-center gap-3 text-sm ${muted}`}><Icon name="pin" size={18}/>Kanpur, Uttar Pradesh, India</p>
            <ul className="mt-5 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">{['Phone Support','After-Sales Service','On-Site Installation','Repair Assistance'].map(service => <li className={`flex items-center gap-2 text-sm ${muted}`} key={service}><span className="text-[#78c4ff]"><Icon name="check" size={15}/></span>{service}</li>)}</ul>
          </div>
        </div>
      </section>
    </main>
    <footer className="bg-[#0c172a]"><div className={`${wrap} pb-24 pt-7`}><div className="flex flex-wrap items-center justify-between gap-3"><Brand/><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5"><NavLinks/></nav></div><p className={`mt-4 border-t border-white/10 pt-4 text-sm ${muted}`}>© {new Date().getFullYear()} Water Saver. All rights reserved.</p></div></footer>
    <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp" className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid size-13 place-items-center rounded-full bg-[#25d366] text-[#082517] shadow-lg shadow-black/30 transition-transform hover:-translate-y-1 sm:right-6 sm:size-14"><Icon name="whatsapp" size={27}/></a>
  </>
}
