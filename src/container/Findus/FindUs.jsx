import React from 'react';
import Aos from 'aos';

import "aos/dist/aos.css";

import { SubHeading } from '../../components';
import { images } from '../../constants';
import { useEffect } from 'react';

const FindUs = () => {
  useEffect(() => {
    Aos.init({durration: 1000});
  }, []);
  
  return(
    <div className="app__bg app__wrapper section__padding" id="contact">
      <div data-aos="fade" data-aos-duration="1000" className="app__wrapper_info">
        <SubHeading title="Contact" />
        <h1 className="headtext__cormorant" style={{ marginBottom: '3rem' }}>Find Us</h1>
        <div className="app__wrapper-content">
          <p className="p__opensans">Piwna 20/26, 00-265 Warsaw</p>
          <p className="p__cormorant" style={{ color: '#DCCA87', margin: '2rem 0' }}>Opening Hours</p>
          <p className="p__opensans">Mon - Fri: 08:00 am - 08:00 pm</p>
          <p className="p__opensans">Sat - Sun: 07:00 am - 07:00 pm</p>
        </div>
        <button type="button" className="custom__button" style={{ marginTop: '2rem' }}>Visit Us</button>
      </div>

      <div className="app__wrapper_img">
        <img data-aos="fade-left" data-aos-duration="1000" data-aos-delay="50" src={images.findus} alt="finus_img" />
      </div>
    </div>

  )
};

export default FindUs;