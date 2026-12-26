export default function Preview({ r }) {
  return (
    <aside className="preview">
      <h1>{r.fullName || 'Your Name'}</h1>
      <p className="muted">{[r.email, r.phone, r.location].filter(Boolean).join('  |  ')}</p>
      {r.summary && <><h4>SUMMARY</h4><p>{r.summary}</p></>}
      {r.experiences.length > 0 && <h4>EXPERIENCE</h4>}
      {r.experiences.map((e, i) => (
        <div key={i}>
          <b>{e.role} — {e.company}</b>
          <div className="muted"><i>{e.startDate} – {e.endDate}</i></div>
          <p>{e.description}</p>
        </div>
      ))}
      {r.educations.length > 0 && <h4>EDUCATION</h4>}
      {r.educations.map((e, i) => (
        <div key={i}>
          <b>{e.degree} — {e.school}</b>
          <div className="muted"><i>{e.startDate} – {e.endDate}</i></div>
        </div>
      ))}
      {r.skills.filter(Boolean).length > 0 && <><h4>SKILLS</h4><p>{r.skills.filter(Boolean).join(', ')}</p></>}
    </aside>
  )
}
