import { useState } from 'react'

const paths: Record<string,string> = {
  cap:'m2 9 10-5 10 5-10 5-10-5Zm4 2v5c4 3 8 3 12 0v-5m4-2v7',
  arrow:'M4 12h15m-6-6 6 6-6 6',
  play:'m9 5 11 7-11 7Z',
  people:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8',
  book:'M12 6v15m0-15C8 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-6-1-10 2Z',
  clock:'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  award:'m8 14-2 8 6-3 6 3-2-8m2-6a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z',
  star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
  code:'m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  design:'m3 21 5-1 13-13-4-4L4 16l-1 5Zm11-15 4 4',
  chart:'M3 3v18h18M7 15l5-5 4 2 5-7',
  mail:'M3 5h18v14H3zM3 6l9 7 9-7',
}
function Icon({name, size=22}: {name:string;size?:number}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={name==='star'?'currentColor':'none'} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>
}
const wrap = 'mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-5 text-sm font-extrabold text-white shadow-card hover:bg-brand-deep'
const sectionSpace = 'py-14 sm:py-18 lg:py-22'
const card = 'rounded-2xl border border-line bg-white shadow-card'
const links = [['Home','home'],['Courses','courses'],['Why EduLearn','features'],['Reviews','reviews']]
const features = [
  ['people','Expert instructors','Learn from industry professionals who bring real-world experience to every lesson.'],
  ['clock','Flexible learning','Study on your schedule with on-demand lessons you can revisit anytime.'],
  ['book','Hands-on projects','Put your skills into practice with projects you’ll be proud to share.'],
  ['award','Recognized certificates','Celebrate your progress with a shareable certificate of completion.'],
]
const courses = [
  {name:'UI/UX Design Fundamentals',type:'Design',icon:'design',color:'#e9e3ff',ink:'#5040ab',lessons:24,rating:'4.9',price:49,description:'Learn to research user needs, map a flow, and turn your ideas into a clickable prototype.'},
  {name:'Web Development Bootcamp',type:'Development',icon:'code',color:'#dfebff',ink:'#224caa',lessons:38,rating:'4.8',price:69,description:'Build responsive websites from scratch with HTML, CSS, and JavaScript.'},
  {name:'Digital Marketing Essentials',type:'Business',icon:'chart',color:'#e4e8ff',ink:'#3847a6',lessons:20,rating:'4.9',price:39,description:'Plan a campaign, choose the right channels, and use analytics to measure your results.'},
]
function Logo(){return <a href="#home" className="inline-flex min-h-11 items-center gap-2.5 text-[23px] font-extrabold tracking-tight"><span className="grid size-10 place-items-center rounded-xl bg-brand text-white"><Icon name="cap" size={25}/></span>EduLearn</a>}
function Heading({tag,title,copy}:{tag:string;title:string;copy:string}){return <div className="mx-auto mb-8 max-w-xl text-center sm:mb-10"><p className="mb-3 text-sm font-extrabold tracking-[.12em] text-brand uppercase">{tag}</p><h2 className="text-3xl leading-tight font-extrabold tracking-[-.04em] text-balance sm:text-[40px]">{title}</h2><p className="mt-3 leading-7 text-pretty text-copy">{copy}</p></div>}

export default function App() {
  const [filter,setFilter]=useState('All courses')
  const [menu,setMenu]=useState(false)
  const [imageFailed,setImageFailed]=useState(false)
  const pageUrl=encodeURIComponent(window.location.href.split('#')[0])
  const socialLinks=[
    ['LinkedIn',`https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`],
    ['Facebook',`https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`],
    ['X',`https://twitter.com/intent/tweet?text=Explore%20EduLearn&url=${pageUrl}`],
  ]
  return <>
    <header id="home" className="border-b border-line bg-white">
      <div className={`${wrap} flex min-h-[76px] flex-wrap items-center justify-between gap-x-5`}>
        <Logo/>
        <button className="min-h-11 rounded-lg px-3 text-sm font-bold md:hidden" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?'Close menu':'Menu'}</button>
        <nav id="navigation" aria-label="Main navigation" className={`${menu?'flex':'hidden'} order-last w-full flex-col gap-1 pb-3 md:order-none md:flex md:w-auto md:flex-row md:gap-7 md:pb-0`}>
          {links.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)} className={`inline-flex min-h-11 items-center text-sm font-bold hover:text-brand ${id==='home'?'text-brand':'text-copy'}`}>{label}</a>)}
        </nav>
        <a className={`${primary} hidden md:inline-flex`} href="#courses">Get started <Icon name="arrow" size={17}/></a>
      </div>
    </header>
    <main>
      <section className="border-b border-line bg-linear-to-br from-mist via-lavender to-[#e7efff]">
        <div style={{ backgroundColor: "rgb(160, 212, 248)" }} className={`${wrap} ${sectionSpace} grid items-center gap-10 lg:grid-cols-2 lg:gap-14`}>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-extrabold tracking-[.1em] text-brand"><span className="size-2 shrink-0 rounded-full bg-brand"/> THE SMARTER WAY TO LEARN</p>
            <h1 className="mt-5 text-[clamp(2.25rem,5.3vw,4.5rem)] leading-[1.08] font-extrabold tracking-[-.055em]">Learn today.<br/><span className="text-brand">Lead tomorrow.</span></h1>
            <p className="mt-5 max-w-md text-base leading-[1.75] text-pretty text-copy sm:text-lg">Build career-ready skills with expert-led online courses. Learn at your own pace and take the next step toward the work you want to do.</p>
            <div className="mt-7 flex flex-wrap gap-3"><a href="#courses" className={primary}>Explore courses <Icon name="arrow" size={18}/></a><a href="#features" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-line bg-white px-5 text-sm font-extrabold shadow-card hover:border-brand hover:text-brand"><Icon name="play" size={16}/> How it works</a></div>
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-bold text-copy"><span className="flex gap-1 text-brand">{Array.from({length:5},(_,i)=><Icon key={i} name="star" size={15}/>)}</span><span><strong className="text-ink">4.9/5</strong> average learner rating</span></div>
          </div>
          <div className="relative mb-3 rounded-3xl border border-white bg-white p-2 shadow-raised lg:ml-3">
            {imageFailed?<div role="img" aria-label="EduLearn graduation cap illustration" className="grid aspect-[1.35] place-items-center rounded-2xl bg-accent-soft text-brand"><Icon name="cap" size={70}/></div>:<img src="/edulearn.png" alt="Student smiling as she studies on a laptop" onError={()=>setImageFailed(true)} className="aspect-[1.35] w-full rounded-2xl object-cover"/>}
            <div className="absolute -bottom-4 left-3 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-raised lg:-left-5"><span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-brand"><Icon name="people"/></span><div><p className="text-lg leading-tight font-extrabold tabular-nums">12,000+</p><p className="text-sm text-copy">Active learners</p></div></div>
          </div>
        </div>
      </section>
      <section style={{ backgroundColor: "rgb(175, 242, 252)" }} id="features" className={`${wrap} ${sectionSpace}`}>
        <Heading tag="Built for the way you learn" title="Why Choose EduLearn?" copy="Get the flexibility, guidance, and practice you need to make real progress."/>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{features.map(([icon,title,copy])=><article key={title} className={`${card} p-6`}><span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-brand"><Icon name={icon}/></span><h3 className="mt-4 text-lg leading-snug font-extrabold tracking-tight">{title}</h3><p className="mt-2 text-sm leading-6 text-copy">{copy}</p></article>)}</div>
      </section>
      <section style={{ backgroundColor: "rgb(160, 212, 248)" }} id="courses" className={`${sectionSpace} border-y border-line bg-lavender`}>
        <div className={wrap}>
          <Heading tag="Explore the catalog" title="Popular Courses" copy="Start with a learner favorite and build a skill you can use right away."/>
          <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Course filters">{['All courses','Design','Development','Business'].map(type=><button key={type} aria-pressed={filter===type} onClick={()=>setFilter(type)} className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold ${filter===type?'border-brand bg-brand text-white':'border-line bg-white text-copy hover:border-brand hover:text-brand'}`}>{type}</button>)}</div>
          <div className="grid gap-5 md:grid-cols-3">{courses.filter(course=>filter==='All courses'||course.type===filter).map(course=><article key={course.name} className={`${card} flex flex-col overflow-hidden`}>
            <div aria-hidden="true" style={{backgroundColor:course.color,color:course.ink}} className="relative grid h-40 shrink-0 place-items-center overflow-hidden"><svg className="absolute inset-0 size-full opacity-15" viewBox="0 0 340 160" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor"><circle cx="170" cy="80" r="65"/><circle cx="170" cy="80" r="85"/><circle cx="170" cy="80" r="108"/><path d="M0 80h340M170 0v160"/></g></svg><div className="relative grid size-24 rotate-[-8deg] place-items-center rounded-3xl border border-white bg-white/85 shadow-card"><Icon name={course.icon} size={44}/></div></div>
            <div className="flex grow flex-col p-6"><p className="text-sm font-bold text-brand">{course.type}</p><h3 className="mt-1 text-lg leading-snug font-extrabold tracking-tight">{course.name}</h3><p className="mt-2 mb-5 grow text-sm leading-6 text-copy">{course.description}</p><div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-4 text-sm font-bold tabular-nums text-copy"><span>{course.lessons} lessons</span><span className="flex items-center gap-1"><span className="text-brand"><Icon name="star" size={15}/></span>{course.rating}</span><strong className="ml-auto text-lg text-ink">${course.price}</strong></div></div>
          </article>)}</div>
        </div>
      </section>
      <section style={{ backgroundColor: "rgb(175, 242, 252)" }} id="reviews" className={`${sectionSpace} bg-mist`}>
        <div className={wrap}>
        <Heading tag="What our learners say" title="Student Testimonials" copy="How EduLearn fits into real lives, from first projects to career changes."/>
        <div className="grid gap-5 md:grid-cols-3">{[
          ['Maya R.','UI/UX Design student','The hands-on projects helped me build a portfolio I felt confident sharing with employers.'],
          ['Daniel K.','Web Development student','I fit the lessons around my full-time job. By the end, I’d built a website I could actually show people.'],
          ['Priya S.','Digital Marketing student','I used what I learned about campaign analytics at work the very next week.'],
        ].map(([name,role,quote])=><figure key={name} className={`${card} flex flex-col p-6`}><div role="img" aria-label="5 out of 5 stars" className="flex gap-1 text-brand">{Array.from({length:5},(_,i)=><Icon key={i} name="star" size={15}/>)}</div><blockquote className="mt-4 mb-5 grow leading-7 text-pretty text-copy">“{quote}”</blockquote><figcaption className="flex items-center gap-3 border-t border-line pt-4"><span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-extrabold text-brand">{name.split(' ').map(part=>part[0]).join('')}</span><div><p className="font-extrabold">{name}</p><p className="text-sm leading-5 text-copy">{role}</p></div></figcaption></figure>)}</div>
        </div>
      </section>
      <section className="bg-mist pb-14 sm:pb-18 lg:pb-22">
        <div className={wrap}>
        <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-brand-deep to-brand px-6 py-12 text-center text-white shadow-raised sm:py-16">
          <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -right-28 -bottom-54 -z-10 w-[440px] text-white/20"><g fill="none" stroke="currentColor">{[72,100,128,156,184].map(radius=><circle key={radius} cx="200" cy="200" r={radius}/>)}</g></svg>
          <h2 className="text-3xl leading-tight font-extrabold tracking-[-.04em] text-balance sm:text-4xl">Ready to learn something new?</h2>
          <p className="mx-auto mt-3 max-w-lg leading-7 text-pretty text-lavender">Find a course that fits your goals and take the first step today.</p>
          <a href="#courses" onClick={()=>setFilter('All courses')} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-extrabold text-brand hover:bg-accent-soft focus-visible:outline-white">Join Now <Icon name="arrow" size={18}/></a>
        </div>
        </div>
      </section>
    </main>
    <footer className="bg-ink text-white">
      <div className={`${wrap} grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <div><Logo/><p className="mt-3 max-w-xs text-sm leading-6 text-lavender">Expert-led online learning for wherever your career takes you.</p></div>
        <nav aria-label="Footer navigation"><h2 className="mb-1 font-extrabold">Explore</h2><ul className="grid sm:grid-cols-2 lg:grid-cols-1">{links.map(([label,id])=><li key={id}><a className="inline-flex min-h-11 items-center text-sm text-lavender hover:underline" href={`#${id}`}>{label}</a></li>)}</ul></nav>
        <div><h2 className="mb-1 font-extrabold">Get in touch</h2><address className="not-italic"><a className="inline-flex min-h-11 items-center gap-2 text-sm text-lavender hover:underline" href="mailto:hello@edulearn.example"><Icon name="mail" size={17}/>hello@edulearn.example</a></address></div>
        <nav aria-label="Share EduLearn"><h2 className="mb-1 font-extrabold">Share EduLearn</h2><ul className="flex flex-wrap gap-x-3">{socialLinks.map(([label,url])=><li key={label}><a className="inline-flex min-h-11 items-center text-sm text-lavender hover:underline" href={url} target="_blank" rel="noopener noreferrer">{label}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul></nav>
      </div>
      <div className="border-t border-white/20"><p className={`${wrap} py-5 text-sm text-lavender`}>© {new Date().getFullYear()} EduLearn. All rights reserved.</p></div>
    </footer>
  </>
}
