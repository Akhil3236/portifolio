export default function SectionHeading({ index, eyebrow, title, intro }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="eyebrow">
        <span>{index}</span> {eyebrow}
      </p>
      <h2>{title}</h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </div>
  )
}
