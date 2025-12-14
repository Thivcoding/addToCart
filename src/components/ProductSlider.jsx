import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'

const ProductSlider = () => {
  return (
    <div className="container my-5">
      <h3 className="text-center mb-4">Our Products</h3>

      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        navigation
        loop={true}
        modules={[Navigation]}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          992: { slidesPerView: 3 },
        }}
      >
        {[1, 2, 3, 4, 5].map((item) => (
          <SwiperSlide key={item}>
            <div className="card h-100 shadow-sm">
              <img
                src="https://via.placeholder.com/300x200"
                className="card-img-top"
                alt="product"
              />
              <div className="card-body text-center">
                <h5 className="card-title">Product {item}</h5>
                <p className="card-text">$20.00</p>
                <button className="btn btn-primary">
                  Add to Cart
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ProductSlider
