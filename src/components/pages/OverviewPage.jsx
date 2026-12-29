import './OverviewPage.css';
import { Link } from 'react-router-dom';
import Footer from '../common/Footer';
import Navbar from '../common/Navbar';

function OverviewPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 overview-page w-full px-8 text-slate-900">
        <div className="mx-auto max-w-[72em]">
          <div className="overview-opening">
            <section aria-labelledby="overview-title" className="overview-purpose">
              <h1 id="overview-title">Overview</h1>
              <p>
                The Rice Computational Neuromechanics Lab studies how computer models of an individual’s body and movement can help guide treatment design. Our goal is to make personalized, model-based treatment planning a clinical reality for people with neurologic and orthopedic movement impairments.
              </p>
              <p>
                People differ in how their joints, muscles, and nervous systems work together. We develop tools to capture those differences in a computational model, then use simulations to explore how an individual might move under different treatment strategies.
              </p>
            </section>
            <section aria-labelledby="overview-research" className="overview-research-panel">
              <h2 id="overview-research">Research in practice</h2>
              <ol className="overview-model-path" aria-label="Our research approach">
                <li><span aria-hidden="true">01</span> Measure movement</li>
                <li><span aria-hidden="true">02</span> Personalize models</li>
                <li><span aria-hidden="true">03</span> Explore treatment strategies</li>
              </ol>
              <p>
                Our project portfolio has included post-stroke walking rehabilitation, surgical and rehabilitation planning for pelvic sarcomas, knee osteoarthritis and joint mechanics, and methods for measuring human motion. These projects connect computational methods with questions about movement and treatment.
              </p>
              <div className="overview-links">
                <Link to="/research">Explore funded projects <span aria-hidden="true">↗</span></Link>
                <Link to="/publications">Read our publications <span aria-hidden="true">↗</span></Link>
              </div>
            </section>
          </div>

          <section aria-labelledby="overview-pipeline" className="overview-section overview-pipeline">
            <p className="overview-eyebrow">The NMSM Pipeline</p>
            <h2 id="overview-pipeline" className="overview-section-title">From movement data to treatment simulations</h2>
            <p className="overview-body-copy overview-pipeline-intro">
              The Neuromusculoskeletal Modeling (NMSM) Pipeline brings this approach into a shared research toolset. Built with OpenSim and MATLAB, it links model personalization with treatment optimization.
            </p>
            <ol className="overview-workflow">
              <li className="overview-workflow-step">
                <span className="overview-step-number" aria-hidden="true">01</span>
                <div>
                  <h3>Personalize the model</h3>
                  <p>Use motion-capture measurements, forces, and muscle activity recordings to adjust joint, muscle-tendon, neural control, and foot-ground contact properties for an individual.</p>
                </div>
              </li>
              <li className="overview-workflow-step">
                <span className="overview-step-number" aria-hidden="true">02</span>
                <div>
                  <h3>Explore treatment options</h3>
                  <p>Reproduce measured movement, check the model’s predictive behavior, and use optimization to investigate treatment strategies tailored to that individual’s goals.</p>
                </div>
              </li>
            </ol>
            <a className="rice-cta overview-pipeline-cta" href="https://nmsm.rice.edu/">Explore the NMSM Pipeline and documentation <span aria-hidden="true">↗</span></a>
          </section>

          <section aria-labelledby="overview-collaborate" className="overview-section overview-collaborate">
            <div>
              <p className="overview-eyebrow">Collaboration</p>
              <h2 id="overview-collaborate" className="overview-section-title">Tools for a shared research effort</h2>
            </div>
            <div>
              <p className="overview-collaborate-copy">
                Our GitHub organization hosts the NMSM Pipeline codebase, tutorials, examples, and test suite. Researchers can explore the tools, report issues, suggest features, or contribute to their development. If your work connects with these questions, explore our team and get in touch.
              </p>
              <div className="overview-links">
                <a href="https://github.com/rcnl-org">Explore our code on GitHub <span aria-hidden="true">↗</span></a>
                <Link to="/people">Meet the team</Link>
                <Link to="/contact">Contact the lab</Link>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default OverviewPage;
