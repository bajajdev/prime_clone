import React from 'react';
import Footer from '../Footer';
import './app.css';

const Home = () => {
  return (
    <div>
      <div className="container">
        <div className="text">
          <h1>Welcome to Prime Video</h1>
          <h4>Join Prime to watch the latest movies, TV shows, and award-winning Amazon Originals</h4>
          <a 
            href='https://www.amazon.in/ap/signin?openid.pape.max_auth_age=0&openid.return_to=https%3A%2F%2Feu.primevideo.com%2Fauth%2Freturn%2Fref%3Dav_auth_ap%3F_t%3D1sgwUVwrpOXZq9oJMLnw45Xyl0WHrzewhYLUmT8cCuMb6lAAAAAQAAAABm0XmycmF3AAAAAPgWC9WfHH8iB-olH_E9xQ%26location%3Dhttps%3A%2F%2Fwww.primevideo.com%2Fsignup%3Fref_%253Ddvah&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&accountStatusPolicy=P1&openid.assoc_handle=amzn_prime_video_sso_in&openid.mode=checkid_setup&countryCode=IN&siteState=258-6149220-6290010&language=en_US&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0' 
            className='link'
          >
            <button className='q'>Sign in to join Prime</button>
          </a>
        </div>
        <img src='/prime photo.png' alt="Screenshot" className="image" />
      </div>

      <br />
      <br />

      <div className="container">
        <div className="text">
          <h1>Movie rentals on Prime Video</h1>
          <h4>Early Access to new movies, before digital subscription</h4>
          <a 
            href='https://www.primevideo.com/storefront/ref=atv_hm_hom_c_9zZ8D2_1_2?merchId=RentBuy&ie=UTF8' 
            className='link'
          >
            <button className='q'>Rent Now</button>
          </a>
        </div>
        <img src='/photoprime.png' alt="Screenshot" className="image" />
      </div>

      <div className="container">
        <div className="text">
          <h1>Your favorite channels all in one place</h1>
          <h4>With Prime Video Channels, find shows and movies from your favorite channels all in one place. Enjoy with an add-on subscription to Channels of your choice</h4>
          <a 
            href='https://www.primevideo.com/storefront/ref=atv_hm_hom_c_9zZ8D2_1_2?merchId=RentBuy&ie=UTF8' 
            className='link'
          >
          </a>
        </div>
        <div className='w'>
        <a href='https://www.lionsgateplay.com'className='link'><button className='p'>Lionsgate Play</button></a>
        <a href='https://www.primevideo.com/gp/video/offers?benefitId=discoveryplusin'className='link'><button className='p'>discovery+</button></a>
        <a href='https://www.primevideo.com/gp/video/offers?benefitId=bbcplayerin'className='link'><button className='p'>B B C<br/>player</button></a>
        <a href='https://www.primevideo.com/gp/video/offers?benefitId=manoramamaxin'className='link'><button className='p'>Manorma Max</button></a>
        <a href='https://www.primevideo.com/gp/video/offers?benefitId=hoichoiin'className='link'><button className='p'>ho!cho!</button></a>
        <a href='https://www.primevideo.com/gp/video/offers?benefitId=chaupalin'className='link'><button className='p'>CHAUPAL</button></a>
        <a href='https://www.primevideo.com/gp/video/offers?benefitId=animetimesin'className='link'><button className='p'>Anime Times</button></a>
        <a href='https://www.primevideo.com/gp/video/offers?benefitId=sonypicturesin'className='link'><button className='p'>Sony Pictures Teams</button></a>
        <a href='https://www.primevideo.com/gp/video/offers?benefitId=mgmin'className='link'><button className='p'>MGM+</button></a>
        </div>
      </div>
      <br />
      <Footer />
    </div>
  );
}

export default Home;
