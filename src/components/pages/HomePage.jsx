import { Link } from 'react-router-dom';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';
import './HomePage.css';

const pathways = [
  { number: '01', title: 'Research', description: 'Computational approaches to walking rehabilitation, joint mechanics, and personalized treatment design.', to: '/research', label: 'View projects' },
  { number: '02', title: 'Publications', description: 'Explore the publications behind our models, methods, and investigations of human movement.', to: '/publications', label: 'Browse publications' },
  { number: '03', title: 'People', description: 'Get to know the researchers, students, and faculty collaborators who bring this work together.', to: '/people', label: 'Meet the team' },
];

function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="home-page flex-1 text-slate-900">
        <div className="home-shell">
          <section className="home-hero" aria-labelledby="home-title">
            <div className="home-hero-copy">
              <p className="home-eyebrow">Rice University · RCNL</p>
              <h1 id="home-title">Rice Computational <span>Neuromechanics</span> Lab</h1>
              <p className="home-hero-summary">Computer models of human movement for personalized treatment research.</p>
              <Link to="/overview" className="rice-cta home-hero-link">About the lab <span aria-hidden="true">↗</span></Link>
            </div>
            <figure className="home-hero-photo">
              <img src="/assets/campus/rice-original-home.jpg" alt="Tree-lined lawn and statue on the Rice University campus" width="1920" height="1080" fetchPriority="high" />
              <figcaption>Rice University campus</figcaption>
            </figure>
          </section>

          <section className="home-vision" aria-labelledby="home-vision-title">
            <div>
              <h2 id="home-vision-title">Our vision</h2>
            </div>
            <div className="home-vision-copy">
              <p>Making model-based personalized treatment design for neurologic and orthopedic movement impairments a clinical reality.</p>
              <p>We study how computer models of an individual’s body and movement can help guide treatment design, connecting computational research with questions about human movement.</p>
            </div>
          </section>

          <section className="home-pathways" aria-label="Explore the lab">
            {pathways.map(pathway => (
              <Link key={pathway.to} to={pathway.to} className="home-pathway quiet-card">
                <span className="home-pathway-number" aria-hidden="true">{pathway.number}</span>
                <h2>{pathway.title}</h2>
                <p>{pathway.description}</p>
                <span className="home-pathway-link">{pathway.label} <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
