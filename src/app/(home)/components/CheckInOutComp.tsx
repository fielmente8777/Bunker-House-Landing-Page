import React from "react";
import CheckInOut from "./Check-in-out";
import CheckInOutForm from "./Check-in-out-Form";

const CheckInOutComp = () => {
  return (
    <div>
      <div className="hidden md:block">
        <CheckInOut />
      </div>
      <div className="md:hidden block">
        <CheckInOutForm />
      </div>
    </div>
  );
};

export default CheckInOutComp;
