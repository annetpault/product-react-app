import React from 'react'
import NavigationBar from './NavigationBar'

const ViewProduct = () => {
  return (
    <div>
      <NavigationBar />
      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
              <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">
                <div className="card" >
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj8jAzqJFBAi3wYm6RduuJn56S0w6tJIHPS7uOISAQtA&s=10" class="card-img-top" alt="..." height="300px" width="300px" />
                  <div className="card-body">
                    <div>
                      <strong>Product Name :</strong> Lakme Liquid Lipstick <br />
                      <strong>Price : </strong> ₹699 <br />
                      <button className="btn btn-success">ADD TO CART</button>
                    </div>

                  </div>
                </div>
              </div>
              <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">
                <div className="card">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDRPZX2C3EM8Yvk-TRJ-HOLCqfjWqiijP1nUp6fyX6nA&s=10" class="card-img-top" alt="..." height="300px" width="300px" />
                  <div className="card-body">
                    <div>
                      <strong>Product Name :</strong>Gucci Lipstick<br />
                      <strong>Price : </strong> ₹5199 <br />
                      <button className="btn btn-success">ADD TO CART</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">
                <div className="card">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVg8tVSTrQGV7AkD6WGU6-GLFO7SX3yqZ3Rk30tVSkBg&s=10" class="card-img-top" alt="..." height="300px" width="300px" />
                  <div className="card-body">
                    <div>
                      <strong>Product Name :</strong>Dior Lipstick<br />
                      <strong>Price : </strong> ₹4899 <br />
                      <button className="btn btn-success">ADD TO CART</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col col-12 col-sm-6 col-md-4 col-lg-3 col-xl-3 col-xxl-3">
                <div className="card">
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPz6YABi1OEm2XUCPY8DGoeld3bUdBptz62siA5W2DFA&s=10" class="card-img-top" alt="..." height="300px" width="300px" />
                  <div className="card-body">
                    <div>
                      <strong>Product Name :</strong>Maybelline Lipstick<br />
                      <strong>Price : </strong> ₹599 <br />
                      <button className="btn btn-success">ADD TO CART</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewProduct