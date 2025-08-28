import React from 'react'
import './App.css'

function Footer() {
  return (
    <div>
        <img src='/footer.png' alt='footer'style={{marginLeft:'650px'}}/>
        <br/>
        <div className='links'>
        <a href='https://www.primevideo.com/help/ref=dvm_MLP_EU_privacy?nodeId=202064890'>Terms and Privacy Notice</a>
        <a href='https://www.amazon.in/ap/signin?openid.pape.max_auth_age=0&openid.return_to=https%3A%2F%2Feu.primevideo.com%2Fauth%2Freturn%2Fref%3Dav_auth_ap%3F_t%3D1sg6uEYTaGI7VhMh37o0bd4YvFjLkNIJ5B2HS7InRVIQ8hAAAAAQAAAABm0YLfcmF3AAAAAPgWC9WfHH8iB-olH_E9xQ%26location%3D%2Fhelp%2Fcontact-us%3Fref_%253Datv_auth_red_aft&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&accountStatusPolicy=P1&openid.assoc_handle=amzn_prime_video_sso_in&openid.mode=checkid_setup&countryCode=IN&siteState=258-6149220-6290010&language=en_US&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0'>Send us feedback</a>
        <a href='https://www.primevideo.com/help/ref=dvm_MLP_EU_help'>Help</a>
        </div>
        <p>© 1996-2024, Amazon.com, Inc. or its affiliates</p>
    </div>
  )
}

export default Footer