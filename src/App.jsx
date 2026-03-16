import { data } from "./data";
import { useState } from "react";
import "./App.css";
import HotelCard from "./HotelCard";

function App() {
  const [hotels, setHotels] = useState(data); //состояние для хранения списка отелей
  const removeHotel = (id) => {
    let newHotels = hotels.filter((hotel) => hotel.id !== id); //создаем новый массив отелей, исключая отель с указанным id
    setHotels(newHotels);
  };

  return (
    <div>
      <div className="container">
        <h1>Top {hotels.length} Hotels</h1>
      </div>
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} removeHotel={removeHotel} />
      ))}
    </div>
  );
}

export default App;
