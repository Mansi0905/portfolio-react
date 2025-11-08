import React from "react";

// Import your local project images
import marvel from "../img/marvel.jpg";
import nebula from "../img/nebula.jpg";
import peach from "../img/peach.jpg";

class Portfolio extends React.Component {
  render() {
    return (
      <section id="work" className="portfolio-mf sect-pt4 route">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="title-box text-center">
                <h3 className="title-a">Portfolio</h3>
                <p className="subtitle-a">Hiiiii... Welcome to my portfolio</p>
                <div className="line-mf"></div>
              </div>
            </div>
          </div>

          <div className="row">
            {/* Marvel Guess Game */}
            <div className="col-md-4">
              <div className="work-box">
                <div className="work-img">
                  <img src={marvel} alt="Marvel Guess Game" className="img-fluid" />
                </div>
                <div className="work-content">
                  <h2 className="w-title">Marvel Guess Game</h2>
                  <span className="w-ctegory">Python</span>
                </div>
              </div>
            </div>

            {/* Nebula Chatbot */}
            <div className="col-md-4">
              <div className="work-box">
                <div className="work-img">
                  <img src={nebula} alt="Nebula Chatbot" className="img-fluid" />
                </div>
                <div className="work-content">
                  <h2 className="w-title">Nebula Chatbot</h2>
                  <span className="w-ctegory">HTML5 CSS3 JS ReactJS</span>
                </div>
              </div>
            </div>

            {/* Peach Talks */}
            <div className="col-md-4">
              <div className="work-box">
                <div className="work-img">
                  <img src={peach} alt="Peach Talks" className="img-fluid" />
                </div>
                <div className="work-content">
                  <h2 className="w-title">Peach Talks</h2>
                  <span className="w-ctegory">HTML5</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default Portfolio;
