import React from "react";
import imageOverlay from "../img/earth.jpg";

class Contact extends React.Component {
  handleSubmit = (e) => {
    e.preventDefault(); // Prevent reload and disable submission
    alert("Form submission is disabled for now 🚫");
  };

  render() {
    return (
      <section
        className="paralax-mf footer-paralax bg-image sect-mt4 route"
        style={{ backgroundImage: `url(${imageOverlay})` }}
      >
        <div className="overlay-mf"></div>
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="contact-mf">
                <div id="contact" className="box-shadow-full">
                  <div className="row">
                    <div className="col-md-6">
                      <h5 className="title-left mb-4">Send a Message</h5>

                      {/* Simple disabled form */}
                      <form onSubmit={this.handleSubmit}>
                        <div className="form-group mb-3">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Your Name"
                          />
                        </div>
                        <div className="form-group mb-3">
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Your Email"
                          />
                        </div>
                        <div className="form-group mb-3">
                          <textarea
                            className="form-control"
                            rows="4"
                            placeholder="Your Message"
                          ></textarea>
                        </div>
                        <button
                          type="submit"
                          className="button button-a button-big button-rouded"
                        >
                          Send Message
                        </button>
                      </form>
                    </div>

                    <div className="col-md-6">
                      <h5 className="title-left mb-4">Get in Touch</h5>
                      <p className="lead">
                        I’d love to hear from you! Feel free to reach out about
                        collaborations, ideas, or feedback.
                        <br />
                        <br />
                        (Form submission is currently disabled 🚫)
                      </p>
                      <div className="socials mt-3">
                        <ul>
                          <li>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                              <span className="ico-circle">
                                <i className="ion-social-github"></i>
                              </span>
                            </a>
                          </li>
                          <li>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                              <span className="ico-circle">
                                <i className="ion-social-linkedin"></i>
                              </span>
                            </a>
                          </li>
                          
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default Contact;
