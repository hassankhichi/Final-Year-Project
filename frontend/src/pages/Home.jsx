import React from 'react'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'
import Topdoctors from "../components/Topdoctors";
import Banners from '../components/Banners';

const Home = () => {
  return (
    <div>
      <Header/>
      <SpecialityMenu/>
      <Topdoctors/>
      <Banners/>
    </div>
  )
}

export default Home