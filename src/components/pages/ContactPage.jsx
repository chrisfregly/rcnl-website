import { cloneElement } from "react";
import Navbar from "../common/Navbar";
import PageIntro from "../common/PageIntro";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { BiSolidPrinter } from "react-icons/bi";
import { MdMarkunreadMailbox } from "react-icons/md";
import Footer from "../common/Footer";

function ContactPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />

      <main id="main-content" tabIndex={-1} className="directory-page flex flex-col items-center w-full px-8 flex-1 text-slate-900">
        <div className="max-w-[72em] w-full flex flex-col">
          
          <PageIntro title="Contact" />
          <div className="directory-toolbar"><p className="directory-section-label">Contact details & location</p></div>

          <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-8">
            <div className="flex justify-center w-full md:justify-start">
              <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                <Contact name={"Email"} href={"mailto:fregly@rice.edu"} info={"fregly@rice.edu"} icon={<MdEmail />} />
                <Contact name={"Phone"} href={"tel:7133484906"} info={"(713) 348-4906"} icon={<FaPhoneAlt />} />
                <Contact name={"Fax"} href={"tel:7133485423"} info={"(713) 348-5423"} icon={<BiSolidPrinter />} />
                <Contact name={"Mail"} href={"https://delivery.rice.edu/overview/rices-addresses-for-mailing-and-shipping-services"} info={
                  <>
                  <p>P.O. Box 1892 MS-321</p>
                  <p>Houston, TX 77251-1892</p>
                  </>
                } icon={<MdMarkunreadMailbox />} />
              </div>
            </div>

            <figure className="contact-map flex flex-col">
            <iframe title="Ryon Lab, Rice University location" loading="lazy" className="w-full h-80 flex-1 min-h-80" allowFullScreen={true}  src="https://www.google.com/maps?q=Ryon+Lab+Rice+University+Houston&z=17&output=embed" />
              <figcaption><p className="font-bold">Ryon Lab</p><p className="text-sm text-slate-600">Rice University · Houston, Texas</p></figcaption>
            </figure>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ContactPage;

function Contact({name, href, info, icon}) {

  return (
    <a href={href} target="_blank" rel="noreferrer">
      <div className="flex flex-col justify-between gap-6 w-full h-full min-h-40 quiet-card border border-slate-200 p-4 bg-white">
        <div className="contact-icon">
          { icon ? cloneElement(icon, {"aria-hidden": true, className: "text-xl"}) : <></> }
        </div>
        <div className="relative top-0">
          <h2 className="font-bold">{name}</h2>
          <div className="text-sm font-normal">{info}</div>
        </div>
      </div>
    </a>
  )
}
