import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCopyright,
    faEnvelope,
    faMapMarkerAlt,
    faPhoneAlt,
} from '@fortawesome/free-solid-svg-icons';

const Footer=()=>{
    return(
        <footer>
            <div className="main-content">
                <div className="left box">
                    <h2>About me</h2>
                    <div className="content">
                        <p>I’m Subrata, a web developer who enjoys turning ideas into approachable, responsive digital experiences.</p>
                        <div className="social">
                            <a href="https://www.facebook.com/subrata.bhunia.319" aria-label="Facebook">
                            <span className="social-icon social-facebook" aria-hidden="true">f</span>
                            </a>
                            <a href="https://twitter.com/contact_subrata" aria-label="Twitter">
                            <span className="social-icon social-x" aria-hidden="true">x</span>
                            </a>
                            <a href="https://www.instagram.com/contact_subrata/" aria-label="Instagram">
                            <span className="social-icon social-instagram" aria-hidden="true">ig</span>
                            </a>
                            <a href="https://github.com/subrata-bhunia" aria-label="GitHub">
                            <span className="social-icon social-github" aria-hidden="true">gh</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="center box">
                    <h2>Address</h2>
                    <div className="content">
                    <div className="place">
                        <span className="fas"><FontAwesomeIcon icon={faMapMarkerAlt} aria-hidden="true" /></span>
                        <a href="https://www.google.com/maps/place/Debpur+Bright+Future+Club+(B.F.C.)/@22.5063131,87.585555,20.22z/data=!4m5!3m4!1s0x0:0xf3dc11d14d2029ca!8m2!3d22.5062777!4d87.5854511" className="text_contact">Debpur, Debra, West Bengal</a>
                    </div>
                    <div className="place">
                        <span className="fas"><FontAwesomeIcon icon={faPhoneAlt} aria-hidden="true" /></span>
                        <a className="text_contact" href="tel:+917318915280">+91-731-891-5280</a>
                    </div>
                    <div className="place">
                        <span className="fas"><FontAwesomeIcon icon={faEnvelope} aria-hidden="true" /></span>
                        <a href="mailto:contact.sbhunia@gmail.com" className="text_contact">contact.sbhunia@gmail.com</a>
                    </div>
                    </div>
                </div>
                <div className="right box">
                    <h2>Contact Me</h2>
                    <div className="content">
                        <p>Have an idea or a project in mind? I’d be glad to hear about it.</p>
                        <a className="footer-contact-link" href="mailto:contact.sbhunia@gmail.com">
                            Send me an email <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>
                
            </div>
            <div className="bottom">
                    <center>
                        <span className="credit">Created By - <a href="/">Subrata Bhunia </a>| </span>
                        <FontAwesomeIcon className="copyright-icon" icon={faCopyright} aria-hidden="true" /><span>{new Date().getFullYear()} All rights reserved.</span>
                    </center>
                </div>
        </footer>
    )
}

export default Footer;