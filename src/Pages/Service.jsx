import React from 'react';
import {NavLink} from 'react-router-dom';
import Sdata from '../DataBase/ServiceData';
// import Logo from '../logo.svg'
import {Helmet} from 'react-helmet';


const Service=()=>{
    return(
        <div className="page-shell">
            <Helmet>
              <title>Subrata | Services</title>
          </Helmet>
            <header className="page-header">
                <p className="page-eyebrow">What I can help with</p>
                <h1 className="service_div">Services</h1>
                <p className="page-description">From shaping an idea to shipping a polished product, I bring design and development together.</p>
            </header>
        <div className="service">
            <div className="container_service">
                    {
                        Sdata.map((val,ind)=>{
                            return(
                                <div className="box" key={ind}>
                                    <div className="content_service">
                                    {/* <img src={Logo} height="30" width="30" alt=" ..." className="logo" /> */}
                                        <h2>{String(ind + 1).padStart(2, '0')} / SERVICE</h2>
                                        <h3>
                                            {val.title}
                                        </h3>
                                        <p>
                                        {val.about}
                                        </p>
                                        <NavLink exact to={val.visit} className="btn btn-text">
                                            <div className="btn-text">Let’s talk <span aria-hidden="true">→</span></div>
                                        </NavLink>
                                    </div>
                                </div>
                            )
                        })
                    }
            </div>
        </div>
        </div>
    )
}

export default Service;