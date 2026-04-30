// components/Card.js
import '../../../style/example.css';
export default function Example({image, title, text }) {
  return (
    <div className="p-4 shadow-lg rounded-lg overflow-hidden">
      <img src={image} alt={title} className="image
      "/>
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-gray-600">{text}</p>
    </div>
  );
}
