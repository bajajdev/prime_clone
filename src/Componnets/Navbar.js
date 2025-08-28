import React from 'react'
import { Link } from 'react-router-dom'
import './app.css'

const Navbar = () => {
  return (
    <nav className='n'>
        <div className='nav'>
          <div className='h'>
          <Link to='/'><button className='b'>primevideo</button></Link>
            <Link to='/'><button className='button'>Home</button></Link>
            <Link to='/movies'><button className='butto'>Movies</button></Link>
            <Link to='/shows'><button className='but'>TV shows</button></Link>
            <Link to='https://www.amazon.in/ap/signin?openid.pape.max_auth_age=0&openid.return_to=https%3A%2F%2Feu.primevideo.com%2Fauth%2Freturn%2Fref%3Dav_auth_ap%3F_t%3D1sgwUVwrpOXZq9oJMLnw45Xyl0WHrzewhYLUmT8cCuMb6lAAAAAQAAAABm0XmycmF3AAAAAPgWC9WfHH8iB-olH_E9xQ%26location%3Dhttps%3A%2F%2Fwww.primevideo.com%2Fsignup%3Fref_%253Ddvah&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&accountStatusPolicy=P1&openid.assoc_handle=amzn_prime_video_sso_in&openid.mode=checkid_setup&countryCode=IN&siteState=258-6149220-6290010&language=en_US&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0'><button className='t'>Join Prime</button></Link>
        </div>
        </div>
    </nav> 
  )
}

export default Navbar