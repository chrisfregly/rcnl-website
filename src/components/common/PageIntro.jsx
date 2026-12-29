import './PageIntro.css';

export default function PageIntro({ title, children }) {
  return (
    <header className="page-intro">
      <h1>{title}</h1>
      {children}
    </header>
  );
}
