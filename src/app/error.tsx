'use client';
export default function Error({ reset }: { reset: () => void }) { return <div className="wrap empty"><h1 className="display display--m">Something went wrong</h1><p>Your bag is safe on this device.</p><button type="button" className="btn btn--ink" onClick={reset}>Try again</button></div>; }
