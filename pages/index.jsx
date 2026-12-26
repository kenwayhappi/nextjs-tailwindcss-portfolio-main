import Hero from '../components/sections/Hero';
import ArchitectureScrollSection from '../components/sections/ArchitectureScrollSection';
import About from '../components/sections/About';
import Parcours from '../components/sections/Parcours';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';

export default function Home() {
	return (
		<div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-24 md:space-y-32">
			<Hero />
			<ArchitectureScrollSection />
			<About />
			<Parcours />
			<Projects />
			<Contact />
		</div>
	);
}
