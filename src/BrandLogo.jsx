export function BrandLockup({ className = '', animated = false }) {
  const mark = <img src="/studio/fold.webp" width="174" height="116" alt="" />
  return <span className={'agent71-lockup ' + className} dir="ltr">
    {animated ? <span className="brand-fold">{mark}</span> : mark}
    <span>Agent<span className="digits">71</span><svg aria-hidden="true" viewBox="0 0 91 79"><path fill="currentColor" d="M0 0H63.36L23.47 78.23H3.91L35.98 16.43H0ZM70.4 0H90.74V78.23H71.97V19.56L57.89 28.16Z"/></svg></span>
  </span>
}
