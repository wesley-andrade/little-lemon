import greekSalad from "../../assets/greekSalad.jpg";
import bruschetta from "../../assets/bruschetta.svg";
import lemonDessert from "../../assets/lemonDessert.jpg";

const dishes = [
  {
    name: "Greek Salad",
    price: "$12.99",
    image: greekSalad,
    alt: "Greek salad with feta cheese and olives",
    description:
      "The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    name: "Bruschetta",
    price: "$5.99",
    image: bruschetta,
    alt: "Freshly prepared bruschetta",
    description:
      "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
  },
  {
    name: "Lemon Dessert",
    price: "$4.99",
    image: lemonDessert,
    alt: "Traditional Little Lemon dessert",
    description:
      "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

export default dishes;
