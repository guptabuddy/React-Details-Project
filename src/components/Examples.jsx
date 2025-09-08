import TabButton from "./TabButton.jsx";
import Section from "./Section.jsx";
import { EXAMPLES } from "../data.js";
import { useState } from "react";
import Tabs from "./Tabs.jsx";

export default function Examples() {
	const [selectedTopic, setSelectedTopic] = useState();

	function handleSelect(selectedButton) {
		// Data being passed to handleSelect function in the selectedButton parameter:-
		// selectedButton = "components", "jsx", "props", "state";
		setSelectedTopic(selectedButton);
		// console.log(selectedTopic);
	}

	let tabContent = <p>Please select a topic.</p>;

	if (selectedTopic) {
		tabContent = (
			<div id="tab-content">
				<h3>{EXAMPLES[selectedTopic].title}</h3>
				<p>{EXAMPLES[selectedTopic].description}</p>
				<pre>
					<code>{EXAMPLES[selectedTopic].code}</code>
				</pre>
			</div>
		);
	}

	return (
		<Section title="Examples" id="examples">
			{/* <h2>Examples</h2> */}
			<Tabs
				// ButtonsContainer="menu"
				buttons={
					<>
						<TabButton isSelected={selectedTopic === "components"} onClick={() => handleSelect("components")}>
							Component
						</TabButton>
						<TabButton isSelected={selectedTopic === "jsx"} onClick={() => handleSelect("jsx")}>
							JSX
						</TabButton>
						<TabButton isSelected={selectedTopic === "props"} onClick={() => handleSelect("props")}>
							Props
						</TabButton>
						<TabButton isSelected={selectedTopic === "state"} onClick={() => handleSelect("state")}>
							State
						</TabButton>
					</>
				}
			>
				{tabContent}
			</Tabs>

			{/* 1st way to render the content conditionally, shown below */}
			{/* In below line the selectedTopic is inside of the JSX code (Section component), that's why we have to use curly braces, if we are directly checking it outside of the JSX code, then we should not use the curly braces, otherwise it will give error. Coding Exercise-14 after L-66 */}

			{/* {!selectedTopic ? (
						<p>Please select a Topic.</p>
					) : (
						<div id="tab-content">
							<h3>{EXAMPLES[selectedTopic].title}</h3>
							<p>{EXAMPLES[selectedTopic].description}</p>
							<pre>
								<code>{EXAMPLES[selectedTopic].code}</code>
							</pre>
						</div>
					)} */}

			{/* 2nd way in L-56 */}

			{/* 3rd way to render content conditionally, using variable */}
		</Section>
	);
}
