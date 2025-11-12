import React, { useContext } from 'react';
import './FoodDisplay.css';
import { StoreContextTemp } from '../../context/StoreContextTemp';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContextTemp);

  const filteredFood = category === "All"
    ? food_list
    // : food_list.filter(item => item.category === category);
    : food_list.filter(item => item.category.toLowerCase() === category.toLowerCase());


  return (
    <div className='food-display' id='food-display'>
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {filteredFood.map((item, index) => (
          <FoodItem
            key={index}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image} // imported food_X variable
          />
        ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
