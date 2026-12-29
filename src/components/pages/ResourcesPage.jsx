import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import PageIntro from "../common/PageIntro";
import resources from "../../data/resources.json"

function ResourcesPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />

      <main id="main-content" tabIndex={-1} className="directory-page flex-1 flex flex-col items-center w-full px-8 text-slate-900">
        <div className="max-w-[72em] w-full flex flex-col">
          
          <div className="w-full">
            <PageIntro title="Resources" />
            <div className="directory-toolbar"><p className="directory-section-label">Lab and academic resources</p></div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {
                resources.map(resource => 
                  <Resource key={resource.description} name={resource.name} description={resource.description} file={resource.file} />)
              }
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ResourcesPage;

function Resource({name, description, file}) {
  return (
    <a href={"assets/resources/"+file} target="_blank" rel="noreferrer">
      <div className="flex flex-col h-full min-h-56 quiet-card bg-white border border-slate-200 text-slate-900">
        <div className="resource-card flex flex-col h-full">
          <div className="resource-card-top"><span>PDF resource</span><span aria-hidden="true">↗</span></div>
          <h2 className="text-lg font-bold">{description}</h2>
          <p className="mt-1 text-sm font-normal text-slate-600">{name}</p>
          <span className="directory-card-action mt-auto pt-6">Open resource <span aria-hidden="true">↗</span></span>
        </div>
      </div>
    </a>
  )
}
