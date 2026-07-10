import React, { useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewProduct = () => {
  const [data,changeData] = useState(
    [
    
    {"name":"Lakme Liquid Lisptick","price":499,"avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj8jAzqJFBAi3wYm6RduuJn56S0w6tJIHPS7uOISAQtA&s=10"},
    {"name":"Gucci Lisptick","price":5199,"avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDRPZX2C3EM8Yvk-TRJ-HOLCqfjWqiijP1nUp6fyX6nA&s=10"},
    {"name":"Dior Lisptick","price":5199,"avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVg8tVSTrQGV7AkD6WGU6-GLFO7SX3yqZ3Rk30tVSkBg&s=10"},
    {"name":"Maybelline Lisptick","price":599,"avatar":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjVmEO4xsmhUNdpmUz3d9OS8sJT9W3a1dc6MqFCDDHAw&s=10"}
    ]
  )



  return (
    <div>
      <NavigationBar />
      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
              {data.map(
                (value,index) => {
                  return(
                  <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">
                <div className="card" >
                  <img src={value.avatar} class="card-img-top" alt="..." height="300px" width="300px" />
                  <div className="card-body">
                    <div>
                      <strong>Product Name :</strong> {value.name} <br />
                      <strong>Price : </strong> {value.price} <br />
                      <button className="btn btn-success">ADD TO CART</button>
                    </div>

                  </div>
                </div>
              </div>
                )
                }
              )}
              
             
             
             
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewProduct