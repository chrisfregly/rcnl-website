import Footer from "../common/Footer";
import Navbar from "../common/Navbar";
import PageIntro from "../common/PageIntro";
import people from "../../data/people.json"

const groups = [
  { title: 'Lab Director', id: 'lab-director', roles: ['Lab Director', 'Lab Lab'] },
  { title: 'Faculty Collaborators', id: 'faculty-collaborators', roles: ['Faculty Collaborator'] },
  { title: 'Research Staff', id: 'research-staff', roles: ['Research Staff'] },
  { title: 'Students', id: 'students', roles: ['Student'] },
];

function PeoplePage() {

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />

      <main id="main-content" tabIndex={-1} className="directory-page people-page flex-1 flex flex-col items-center w-full px-8 text-slate-900">
        <div className="max-w-[72em] w-full flex flex-col">
          
          <div className="w-full">
            <PageIntro title="People" />
            <nav className="people-jump-links" aria-label="People sections">
              {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}
            </nav>
            <div className="people-groups">
              {groups.map((group, index) => (
                <section key={group.id} aria-labelledby={group.id}>
                  <h2 id={group.id} className="people-section-heading">
                    <span className="people-section-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    {group.title}
                  </h2>
                  <div className="people-grid">
                    {people.filter(person => group.roles.includes(person.role)).map(person => (
                      <Person key={person.name} {...person} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default PeoplePage;

function Person({name, titles, role, description, website, email, image}) {

  const href = website || (email ? "mailto:" + email : undefined);
  const Container = href ? "a" : "div";
  return (
    <Container href={href} target={href ? "_blank" : undefined} rel={href ? "noreferrer" : undefined}>
      <div className="flex items-center h-full min-h-48 gap-4 px-4 py-4 quiet-card bg-white border border-slate-200 sm:px-6">
        <div className="shrink-0 w-16 h-16 border rounded-full sm:w-20 sm:h-20 border-slate-200 overflow-clip">
          <img alt="" loading="lazy" className="h-full w-full object-cover" src={`assets/people/${image}`}/>
        </div>
        <div className="flex flex-col min-w-0 flex-1">
          <p className="text-sm font-bold text-blue">{role}</p>
          <h3 className="text-lg font-bold">{name}{titles?.length > 0 ? "," : ""} {(titles || []).join(", ")}</h3>
          <p className="text-sm font-normal">{description}</p>
        </div>
      </div>
    </Container>
  )
}
