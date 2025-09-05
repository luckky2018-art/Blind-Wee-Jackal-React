import React from 'react'

import { Helmet } from 'react-helmet'

import './home.css'

const Home = (props) => {
  return (
    <div className="home-container">
      <Helmet>
        <title>Blind Wee Jackal</title>
        <meta property="og:title" content="Blind Wee Jackal" />
      </Helmet>
    </div>
  )
}

export default Home
