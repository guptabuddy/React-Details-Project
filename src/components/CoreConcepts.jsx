import { CORE_CONCEPTS } from "../data.js";
import CoreConcept from "./CoreConcept.jsx";
import Section from "./Section.jsx";

export default function CoreConcepts() {
	return (
		<Section title="Core Concepts" id="core-concepts">
			{/* <h2>Core Concepts</h2> */}
			<ul>
				{/* <CoreConcept image={CORE_CONCEPTS[0].image} title={CORE_CONCEPTS[0].title} description={CORE_CONCEPTS[0].description} /> */}
				{/* Using Spread syntax below*/}
				{/* <CoreConcept {...CORE_CONCEPTS[1]} /> */}
				{/* <CoreConcept {...CORE_CONCEPTS[2]} /> */}
				{/* <CoreConcept {...CORE_CONCEPTS[3]} /> */}
				{CORE_CONCEPTS.map((conceptItem) => (
					<CoreConcept key={conceptItem.title} {...conceptItem} />
				))}
			</ul>
		</Section>
	);
}
