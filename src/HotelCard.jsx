import { useState } from "react";

const HotelCard = ({ hotel, removeHotel }) => {
  const { id, hotelName, description, image, source } = hotel;
  const [showMore, setShowMore] = useState(false);

  return(
            <div key={id}>
            <div className="container">
              <h2>
                {id} - {hotelName} 
              </h2>
            </div>
            <div className="container">
              <p>
                {showMore ? description : description.substring(0, 100) + "..."} 
                <button onClick={() => setShowMore(!showMore)}>
                  {showMore ? "Show Less" : "Show More"}
                </button>
              </p>
            </div>
            <div></div>
            <div className="container">
              <img src={image} width="500px" alt={hotelName} />
            </div>
            <div className="container">
              <p>Source: {source}</p>
            </div>
            <div className="container">
              <button className="btn" onClick={() => removeHotel(id)}>
                Remove
              </button>
            </div>
          </div>
  )

}
export default HotelCard;