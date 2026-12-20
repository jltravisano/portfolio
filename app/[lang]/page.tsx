import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Section from "@/components/Section";
import Skills from "@/components/Skills";
import { getDictionary, hasLocale } from "./dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
	const { lang } = await params;
	if (!hasLocale(lang)) notFound();
	const dict = await getDictionary(lang);

	return (
		<main>
			<Hero dict={dict.hero} />
			<Section
				id="projects"
				label="作品"
				number="01"
				title={dict.projects.title}
			>
				<Projects dict={dict.projects} />
			</Section>
			<Section
				id="skills"
				label="技術"
				number="02"
				title={dict.skills.title}
				alt
			>
				<Skills dict={dict.skills} />
			</Section>
			<Section id="contact" label="連絡" number="03" title={dict.contact.title}>
				<Contact dict={dict.contact} />
			</Section>
		</main>
	);
}
