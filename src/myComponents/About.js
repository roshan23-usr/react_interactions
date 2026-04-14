import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  let stylec={width: "18rem"}
  return (
    <div>
      <h3>FOUNDER</h3>
      <div className="card m-5" style={stylec}>
        <img src="https://avatars.githubusercontent.com/u/208119324?v=4" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">UNGARLA SUJITH ROSHAN</h5>
          <p className="card-text">s/o : Ungarla Rajanna & Ungarla Sukanya</p>
          <Link to="https://github.com/roshan23-usr" className="btn btn-success text-center">Go More</Link>
        </div>
      </div>
    </div>
  )
}

export default About
