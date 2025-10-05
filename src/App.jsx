import React from 'react'
import Navbar from './components/Navbar'
import Trending from './components/trending'
import Latest from './components/latest'
import NewsPage from './components/Newspage'
import Bloglist from './components/Bloglist'
import NewsLetter from './components/NewsLetter'
import Footer from './components/footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <NewsPage/>
      {/* <Latest/> */}
      <Bloglist/>
      <NewsLetter/>
      <br />
      <Footer/>
      
      {/* <Trending/> */}

    </div>
  )
}

export default App
