import React, {  useRef ,useState, useEffect } from "react";
import { useSelector } from "react-redux";

import './Home.css'

function Home() {
  const status = useSelector((state) => state.auth.status);
const videoRef = useRef(null);

  const playVideo = async () => {
    try {
      videoRef.current.muted = false;
      videoRef.current.volume = 1;
      await videoRef.current.play();
    } catch (err) {
      console.log(err);
    }
  };

  

  const displayContent = () => {
    if (!status) {
      return <h1 className="content-login">Login To Play Games</h1>;
    }

    return (
    <div className="home">
      <button  className="play-btn"
      onClick={playVideo}>
        Tap To Play Game 
      </button>
      <video
        ref={videoRef}
        width="100%"
      >
        <source src="/videos/home.mp4" type="video/mp4" />
      </video>

      
    </div>
  );
  };

  return <div className="main">{displayContent()}</div>;
}

export default Home;

