// This is without Destrcuturing, here we used the props parameter, in next method we directly destructured the children prop.
// We are not passing this children prop to the TabButton component, it's passed by react inside the prop object by default.

// export default function TabButton(props) {
// 	return (
// 		<li>
// 			<button>{props.children}</button>
// 		</li>
// 	);
// }

export default function TabButton({ children, isSelected, ...prop }) {
	console.log("TABBUTTON COMPONENT EXECUTING");

	return (
		<li>
			<button className={isSelected ? "active" : ""} {...prop}>
				{children}
			</button>
		</li>
	);
}
