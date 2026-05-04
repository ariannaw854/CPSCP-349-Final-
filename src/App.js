import React, {useState, useEffect } from 'react';
import './App.css';

function Intro({onComplete}) {
  const [ showCursor, setShowCursor] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const cursorInterval = setInterval(() => setShowCursor(prev => !prev), 500);
    const timeInterval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => {
      clearInterval(cursorInterval);
      clearInterval(timeInterval);
  
    };
  }, []);

return (
  <div className="intro">
    <div className="material">
      <div className= "menu">--- MENU ---</div>
      <button className="button" onClick={onComplete}> TUSKMAGAZINE.COM </button>
      <div className="item"> ARCHIVES </div>
      <div className="item"> MEDIA </div>
      <div className="time">
        <span>REW</span>
        <span>{currentTime.toLocaleTimeString('en-US')}</span>
        <span>{currentTime.toLocaleDateString('en-US')}</span>
      </div>
      <div className="intro-cursor" style={{ opacity: showCursor ? 1 : 0 }}> ▸ </div>
    </div>
  </div>
);
}

function Home() {
  const articles = [1, 2, 3,4,5, 6];
  return (
    <div className="home"> 
      <div className="hero"> 
        <img src={process.env.PUBLIC_URL + "/hero-banner.png"} alt="Banner"/>
      </div>
      <nav className="nav">
        <button> home </button>
        <button> arts </button>
        <button> culture </button>
        <button> lifestyle </button>
        <button> archives </button>
      </nav>
       <div className="content">
        <div className="articles">
          {articles.map(n => (
            <div key={n} className="article-box">
              <div className="article-img"></div>
              <p>Title</p>
              <p>Author</p>
            </div>
          ))}
        </div>
        <div className="scroll-text">
          <div>TUSK MAGAZINE TUSK MAGAZINE TUSK MAGAZINE TUSK MAGAZINE TUSK MAGAZINE TUSK MAGAZINE TUSK MAGAZINE TUSK MAGAZINE</div>
        </div>
        <div className="about">
          <div className="blue-box"> <img src={process.env.PUBLIC_URL + "/neye_.png"}/></div>
          <div className="about-text">
            <img src={process.env.PUBLIC_URL + "/tusk-logo.png"}/>
            <p className="caption">cal-state fullerton student-run magazine</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          </div>
        </div>
        <div className="grid">
          <div className="grid-square blue">T</div>
          <div className="grid-square photo"> <img src={process.env.PUBLIC_URL + "/eye_.png"}/></div>
          <div className="grid-square blue">S</div>
          <div className="grid-square photo"> <img src={process.env.PUBLIC_URL + "/eye_.png"}/></div>

          <div className="grid-square photo"> <img src={process.env.PUBLIC_URL + "/eye_.png"}/></div>
          <div className="grid-square blue">U</div>
          <div className="grid-square photo"> <img src={process.env.PUBLIC_URL + "/eye_.png"}/></div>
          <div className="grid-square blue">K</div>
      
          <div className="grid-square blue">2</div>
          <div className="grid-square photo"> <img src={process.env.PUBLIC_URL + "/eye_.png"}/></div>
          <div className="grid-square blue">5</div>
          <div className="grid-square black"></div>
          
          <div className="grid-square black"></div>
          <div className="grid-square blue">T</div>
          <div className="grid-square photo"> <img src={process.env.PUBLIC_URL + "/eye_.png"}/></div>
          <div className="grid-square blue">H</div>
        </div>
      </div>
    </div>
  );
}
function App() {
  const [showIntro, setShowIntro] = useState(true);
  if (showIntro) { return <Intro onComplete={() => setShowIntro(false)} />; }
  return <Home />;
}

export default App;