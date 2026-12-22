import Header from "@/components/site/header";
import Hero from "@/components/site/hero";
import About from "@/components/site/about";
import Skills from "@/components/site/skills";
import Projects from "@/components/site/projects";
import Trajectory from "@/components/site/trajectory";
import Certificates from "@/components/site/certificates";
import Contact from "@/components/site/contact";
import Reveals from "@/components/site/reveals";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Trajectory />
        <Certificates />
        <Contact />
      </main>
      <footer className="shell py-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Camilo Benitez. Todos los derechos reservados.
      </footer>
      <Reveals />
    </>
  );
}
