import "./Card1.css";


const Card1 = ({
  name = "Abdullah",
  profession = "Professional Developer",
  age = 20,
  experience = 1,
  city = "Karachi",
  imageURL = "https://images.unsplash.com/photo-1761839258575-038fef381ee7?w=600"
}) => {
  return (
    <div>
      <img src={imageURL} alt={name} width="120" />
      <p>{name}</p>
      <p>Age: {age}</p>
      <p>Profession: {profession}</p>
      <p>Experience: {experience} years</p>
      <p>City: {city}</p>
    </div>
  );
};

export default Card1;