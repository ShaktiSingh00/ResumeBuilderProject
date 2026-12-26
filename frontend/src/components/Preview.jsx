export default function Preview({ r }) {
  const t = r.template || 'classic'
  const contact = [r.email, r.phone, r.location].filter(Boolean)
  const skills = r.skills.filter(Boolean)
  const name = r.fullName || 'Your Name'
  const st = r.color ? { '--accent': r.color } : undefined

  const summary = r.summary && <><h4>SUMMARY</h4><p>{r.summary}</p></>
  const exp = <>
    {r.experiences.length > 0 && <h4>EXPERIENCE</h4>}
    {r.experiences.map((e, i) => (
      <div key={i}>
        <b>{e.role} — {e.company}</b>
        <div className="muted"><i>{e.startDate} – {e.endDate}</i></div>
        <p>{e.description}</p>
      </div>
    ))}
  </>
  const edu = <>
    {r.educations.length > 0 && <h4>EDUCATION</h4>}
    {r.educations.map((e, i) => (
      <div key={i}>
        <b>{e.degree} — {e.school}</b>
        <div className="muted"><i>{e.startDate} – {e.endDate}</i></div>
      </div>
    ))}
  </>
  const skillsBlock = skills.length > 0 && <><h4>SKILLS</h4><p>{skills.join(', ')}</p></>

  if (t === 'sidebar' || t === 'creative') {
    return (
      <aside className={`preview tpl-${t === 'creative' ? 'creative' : 'sidebar'}`} style={st}>
        <div className="side">
          <h1>{name}</h1>
          {contact.map((c) => <p key={c}>{c}</p>)}
          {skills.length > 0 && <><h4>SKILLS</h4>{skills.map((s) => <p key={s}>{s}</p>)}</>}
        </div>
        <div className="main">{summary}{exp}{edu}</div>
      </aside>
    )
  }
  if (t === 'executive' || t === 'bold') {
    return (
      <aside className={`preview tpl-${t}`} style={st}>
        <div className="banner"><h1>{name}</h1>{t === 'bold' ? <p>{contact.map((c) => <span key={c}>{c}<br /></span>)}</p> : <p>{contact.join('  |  ')}</p>}</div>
        <div className="body">{summary}{exp}{edu}{skillsBlock}</div>
      </aside>
    )
  }
  return (
    <aside className={`preview tpl-${t}`} style={st}>
      <h1>{name}</h1>
      <p className="muted">{contact.join('  |  ')}</p>
      {summary}{exp}{edu}{skillsBlock}
    </aside>
  )
}
