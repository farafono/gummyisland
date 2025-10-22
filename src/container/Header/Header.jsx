import React from 'react';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Header.css';

const Header = () => (
  <div className="app__header app__wrapper section__padding" id="home">
    <div className="app__wrapper_info">
      <SubHeading title="Chase the new flavour"/>
      <h1 className="app__header-h1">The Key to a Good Mood</h1>
      <p className="p__opensans" style={{ margin: '2rem 0'}}>Our mission is to provide high-quality, delicious gummy candies to candy lovers everywhere and spread joy one sweet treat at a time </p>
      <button type="button" className="custom__button">Explore Us</button>
    </div>

    <div className="app__wrapper_img">
      <img src={images.welcome} alt="header"/>
    </div>
  </div>
);

export default Header;
