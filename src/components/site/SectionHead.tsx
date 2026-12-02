export function SectionHead({
  no,
  kicker,
  title,
  sub,
  id,
}: {
  no: string
  kicker: string
  title: string
  sub?: string
  id: string
}) {
  return (
    <header className="sec-head">
      <div className="label">
        <span className="num text-gold">{no}</span>
        <span>{kicker}</span>
      </div>
      <h2 id={id} className="display-sm max-w-[26ch]">
        {title}
      </h2>
      {sub ? <p className="lead max-w-[58ch]">{sub}</p> : null}
    </header>
  )
}
