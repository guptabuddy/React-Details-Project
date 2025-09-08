// function CoreConcept(props) {
// 	return (
// 		<li>
// 			<img src={props.image} alt={props.title} />
// 			<h3>{props.title}</h3>
// 			<p>{props.description}</p>
// 		</li>
// 	);
// }

// In the above function/component we receive the props as an object and then we are using them inside the function,
// but we can also receive them as individual arguments using Destructuring as done in below function/component.

export default function CoreConcept({ image, title, description }) {
	return (
		<li>
			<img src={image} alt={title} />
			<h3>{title}</h3>
			<p>{description}</p>
		</li>
	);
}
