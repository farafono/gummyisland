import React, { useEffect } from 'react';
import { GiPrivateFirstClass } from 'react-icons/gi';
import Aos from 'aos';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Founder.css';
import 'aos/dist/aos.css';

const Founder = () => {
  useEffect(() => {
    Aos.init({durration: 1000});
  }, []);

    return(
        <div className="app__founder app__wrapper section__padding">
          <div className="app__wrapper_img app__wrapper_img-reverse">
            <img data-aos="fade-right" data-aos-duration="1000" src={images.founder} alt="founder_image" />
          </div>
          
          <div data-aos="fade" data-aos-duration="800" className="app__wrapper_info">
            <SubHeading title="Founder's word" />
            <h1 className="headtext__cormorant">What we believe in</h1>
      
            <div className="app__founder-content">
              <div className="app__founder-content_quote">
                <img src={images.quote} alt="quote_image" />
                <p className="p__opensans">Gummy candies, with their playful shapes and fruity flavors,</p>
              </div>
              <p className="p__opensans"> are a whimsical reminder to let go of the stresses of everyday life and indulge in a moment of pure delight. They take us back to our childhood, where every bite was a burst of joy and every chew a carefree adventure. Whether enjoyed alone or shared with friends, gummy candies are a timeless treat that bring a smile to our faces and a sweetness to our souls. </p>
            </div>
      
            <div className="app__founder-sign">
              <p>Blackbeard</p>
              <p className="p__opensans">Founder</p>
            </div>
          </div>
        </div>
    )
};


export default Founder;
