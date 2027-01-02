export default function Loading() {
  return <div className="wrap skeleton" role="status"><span className="sr-only">Loading</span>{[0, 1, 2].map((i) => <div key={i} className="sk" />)}</div>;
}
