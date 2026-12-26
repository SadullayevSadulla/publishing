export default function PageHero({ title, lead, children }) {
  return (
    <div className="sky">
      <div className="wrap in">
        <h1 className="h1">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children && (
          <div style={{ marginTop: 36, width: '100%', display: 'grid', justifyItems: 'center' }}>{children}</div>
        )}
      </div>
    </div>
  );
}
