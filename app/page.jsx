import About from "../components/ui/About";
import Hero from "../components/ui/Hero";
import Contact from "../components/ui/Contact";
import Services from "../components/ui/Services";
import Cta from "../components/ui/Cta";

export const metadata = {
  title: 'Home - Teaching millions how to code and helping businesses scale',
  description: 'Full Stack Developer & Educator helping developers upskill themselves. Learn modern web development through hands-on courses, real projects, and industry best practices.',
  openGraph: {
    title: 'Tech with Mahe - Teaching millions how to code',
    description: 'Full Stack Developer & Educator helping developers upskill themselves through modern web development courses and hands-on projects.',
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Cta />
      <Contact />
    </>
  );
}
