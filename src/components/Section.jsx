export default function Section({ children, title, ...prop }) {
	// In above line rest is used - ...prop
	// In below section tag, spread is used- ...prop
	return (
		<section {...prop}>
			<h2>{title}</h2>
			{children}
		</section>
	);
}
