import Navbar from "@/components/Navbar";
import { About, Certifications, Contact, Footer, Hero, Projects, Resume, Skills, VulnerabilityScannerCaseStudy } from "@/components/Sections";

export default function Home() {
  return <><Navbar/><main><Hero/><About/><Skills/><Projects/><VulnerabilityScannerCaseStudy/><Certifications/><Resume/><Contact/></main><Footer/></>;
}
