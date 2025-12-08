import React from "react";
import { TrustedByStyle } from "./trusted-by-style";
import { faBuildingColumns } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const TrustedbyComponent = () => {
  return (
    <TrustedByStyle>
      <h1>Trusted By</h1>
      <div className="parent">
        <div className="child">
          <div className="circular__parent">
            <div className="circle">
              <FontAwesomeIcon icon={faBuildingColumns} fontSize="30px" />
            </div>
          </div>
          <div className="box__content">
            <span className="numbers">100+</span>
            <span className="details">Colleges</span>
            <div className="box__color"></div>
          </div>
        </div>
        <div className="child">
          <div className="circular__parent">
            <div className="circle">
              <FontAwesomeIcon icon={faBuildingColumns} fontSize="30px" />
            </div>
          </div>
          <div className="box__content">
            <span className="numbers">150</span>
            <span className="details">Professional Trainers</span>
            <div className="box__color"></div>
          </div>
        </div>
        <div className="child">
          <div className="circular__parent">
            <div className="circle">
              <FontAwesomeIcon icon={faBuildingColumns} fontSize="30px" />
            </div>
          </div>
          <div className="box__content">
            <span className="numbers">1000+</span>
            <span className="details">Study Materials</span>
            <div className="box__color"></div>
          </div>
        </div>
        <div className="child">
          <div className="circular__parent">
            <div className="circle">
              <FontAwesomeIcon icon={faBuildingColumns} fontSize="30px" />
            </div>
          </div>
          <div className="box__content">
            <span className="numbers">100000+</span>
            <span className="details">Students</span>
            <div className="box__color"></div>
          </div>
        </div>
      </div>
    </TrustedByStyle>
  );
};
export default TrustedbyComponent;
