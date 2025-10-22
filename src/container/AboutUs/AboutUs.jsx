import React, { useEffect } from 'react';
import Aos from 'aos';

import { images } from '../../constants';
import './AboutUs.css';
import "aos/dist/aos.css";

const AboutUs = () => {

  useEffect(() => {
    Aos.init({durration: 800});
  }, []);
  
  return(
    <div className="app__aboutus app__bg flex__center section__padding" id="about">
      <div className="app__aboutus-overlay flex__center">
        <img src={images.G} alt="g letter" />
      </div>

      <div className="app__aboutus-content flex__center">
        <div data-aos="fade-right" data-aos-duration="800" className="app__aboutus-content_about">
          <h1 className="headtext__cormorant">About Us</h1>
          <img src={images.spoon} alt="about_spoon" className="spoon__img" />
          <p className="p__opensans">At our gummy candy shop, we believe that life is too short to not enjoy a little sweetness every day. We offer a wide selection of gummy candies in various shapes, flavors, and sizes, hand-picked to bring a smile to your face.</p>
          <button type="button" className="custom__button">Know more</button>
        </div>

        <div className="app__aboutus-content_knife flex__center">
          <img data-aos="fade-up" data-aos-duration="800" src={images.path} alt="about_knife" />
        </div>

        <div data-aos="fade-left" data-aos-duration="800" className="app__aboutus-content_history">
          <h1 className="headtext__cormorant">Our History</h1>
          <img src={images.spoon} alt="about_spoon" className="spoon__img" />
          <p className="p__opensans">Our gummy candy shop has a rich history rooted in a passion for all things sweet and chewy. Founded by candy connoisseurs who wanted to share their love for gummy candies with the world.</p>
          <button type="button" className="custom__button">Know more</button>
        </div>
      </div>


    </div>
  )

};

export default AboutUs;
