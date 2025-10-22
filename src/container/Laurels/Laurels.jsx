import React, { useEffect } from 'react';
import Aos from 'aos';

import { SubHeading } from '../../components';
import { images, data } from '../../constants';
import './Laurels.css';
import "aos/dist/aos.css";

const AwardCard = ({ award: { imgUrl, title, subtitle } }) => (
  <div className="app__laurels_awards-card">
    <img src={imgUrl} alt="awards" />
    <div className="app__laurels_awards-card_content">
      <p className="p__cormorant" style={{ color: '#DCCA87' }}>{title}</p>
      <p className="p__opensans">{subtitle}</p>
    </div>
  </div>
);

const Laurels = () => {

  useEffect(() => {
    Aos.init({durration: 800});
  }, []);

  return(
    <div className="app__bg app__wrapper section__padding" id="awards">
      <div data-aos="fade-right" data-aos-duration="800" className="app__wrapper_info">
        <SubHeading title="Awards & recognition" />
        <h1 className="headtext__cormorant">Our Laurels</h1>

        <div className="app__laurels_awards">
          {data.awards.map((award) => <AwardCard award={award} key={award.title} />)}
        </div>
      </div>

      <div data-aos="fade" data-aos-duration="800" className="app__wrapper_img">
        <img src={images.laurels} alt="laurels_img" />
      </div>
    </div>
  )
};

export default Laurels;