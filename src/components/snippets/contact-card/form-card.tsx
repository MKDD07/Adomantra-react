import React, { useEffect, useRef } from "react";
import "./contact-card.scss";
import { Btn } from "../../btn/Btn";

export default function FormCard() {
  return (
              <form id="contact__form" method="POST" action="./mail.php">
                <div className="contact-formwrap">
                  <div className="contact-formfield">
                    <input type="text" name="name" id="name" placeholder="Name*" />
                  </div>
                  <div className="contact-formfield">
                    <input type="text" name="email" id="email" placeholder="Email*" />
                  </div>
                  <div className="contact-formfield">
                    <input type="text" name="phone" id="phone" placeholder="Phone*" />
                  </div>
                  <div className="contact-formfield">
                    <input type="text" name="company" id="company" placeholder="Company" />
                  </div>
                  <div className="contact-formfield">
                    <select name="Budget" id="Budget" defaultValue="">
                      <option value="" disabled>
                        Budget*
                      </option>
                      <option value="1">5,000 - 10,000</option>
                      <option value="2">10,000 - 15,000</option>
                      <option value="3">15,000 - 20,000</option>
                      <option value="4">20,000 - 25,000</option>
                      <option value="5">25,000 - Above</option>
                    </select>
                  </div>
                  <div className="contact-formfield">
                    <input type="text" name="solution" id="solution" placeholder="Solution*" />
                  </div>
                  <div className="contact-formfield message">
                    <input type="text" name="message" id="message" placeholder="Message*" />
                  </div>
                </div>
                <div className="submit-btn">
                  <Btn text="Send Message" type="submit"/>
                </div>
                <div id="response-message"></div>
              </form>
  );
}
