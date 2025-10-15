import React from 'react'
import Hero from '../components/Hero'
import LastesCollection from '../components/LastesCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsletterBox from '../components/NewsletterBox'

const Home = () => {
  return (
    <div>
        <Hero />
        <LastesCollection />
        <BestSeller />
        <OurPolicy />
        <NewsletterBox />
    </div>
  )
}

export default Home