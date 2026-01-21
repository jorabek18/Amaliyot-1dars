import React from 'react'
import "./Card.css"

function Card({image, name, price, aksiya, reting}) {
  return (
    <div className='card'>
      <div className="card-img">
        {aksiya ? ( <div className="skitka">-{aksiya}</div> ) : null}
        <img src={image} alt={name} />
        <button className="add-btn">Add To Cart</button>
      </div>

      <div className="bolacha">
        <h2>{name}</h2>
        <div className="yonma-yon">
          <p className="p1">${price}</p>
          {aksiya ? ( <p className="p2">${price + 100}</p> ) : null}
        </div>

        <div className="reting-yulduz">
          {"⭐️".repeat(reting)}
        </div>
      </div>
    </div>
  )
}

export default Card 