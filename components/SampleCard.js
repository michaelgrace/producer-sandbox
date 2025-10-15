export default function SampleCard({ title, children }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: 12, borderRadius: 6 }}>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  )
}
