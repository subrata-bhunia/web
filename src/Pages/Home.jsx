import React from 'react';
import {Helmet} from 'react-helmet';
import Carousal from '../Components/Carousal';
import Typewriter from 'typewriter-effect';
import {NavLink} from 'react-router-dom';
import ChatBot from 'react-simple-chatbot';
import Cdata from "../DataBase/ChatData";
import { ThemeProvider } from 'styled-components';
import chat_styles from '../Components/ChatStyle';
//Chatbot Avatar
import bot from '../Images/Icons/bot.svg';
import user from '../Images/Icons/user.svg';
// import HNY from '../Components/HNY';
//


const Home=()=>{
    return(
        <div className="home">
            <Helmet>
                <title>
                    Subrata | Web & App Developer | UI & UX Designer
                </title>
            </Helmet>
            {/* <div>
                <HNY />
            </div> */}
            {/* Just for Happy new year Event */}
            {/* <div className="climacell-widget home-widget" data-apikey="4EEXliJwhnMP3dJ8EB9nKfA6vnFAJnZp" data-type="nowcast" data-location-name="Debpur, West Bengal 721156, India" data-location-lon="87.568131928545" data-location-lat="22.512938549785886" data-size-mode="small" data-font-color="#000" data-background-color="transparent" data-background-opcity="0.5" data-font-family="times new roman" data-weather-params="temp:C,precipitation:mm/hr" data-precipitation-timeline="true" data-allow-users-enter-address="true" ></div> */}
            <section className="home-hero" aria-label="Introduction">
            <Carousal />
                <div className="home-copy">
                <p className="home-eyebrow">Web developer · UI/UX enthusiast</p>
                <h1 className="heading">
                    Building thoughtful
                    <br />
                    <strong>digital experiences.</strong>
                </h1>
                <div className="sub-title">
                    <Typewriter 
                        options={{
                            strings: ["Web & App Developer", "Learner" , "UI & UX Design"] ,
                            autoStart:true,
                            loop:true,
                            delay:50
                        }}
                    />
                </div>
                <div className="home-button btn">
                    <NavLink exact to="/services">
                        Explore my services <span aria-hidden="true">→</span>
                    </NavLink>
                </div>
            </div>
            </section>
            <section className="home-intro">
                <div>
                    <p className="page-eyebrow">A little about my work</p>
                    <h2>Design-minded development, from first sketch to final pixel.</h2>
                    <p>I build useful, responsive web experiences with a focus on clear interfaces, thoughtful details, and technology that works for people.</p>
                </div>
                <div className="intro-highlights">
                    <div className="intro-highlight"><span>01</span> Frontend development</div>
                    <div className="intro-highlight"><span>02</span> Interface design</div>
                    <div className="intro-highlight"><span>03</span> Full-stack foundations</div>
                </div>
            </section>
            <div className="chatbot">
                <ThemeProvider theme={chat_styles}>
                <ChatBot
                    steps={Cdata}
                    headerTitle="Chat with Subrata"
                    placeholder="Choose a topic..."
                    customDelay={450}
                    botAvatar={bot}
                    userAvatar={user}
                    floating
                    floatingIcon={bot}
                    width="380px"
                    height="520px"
                    recognitionEnable={false}
                    />
                </ThemeProvider>
            </div>
        </div>
    )
}

export default Home;