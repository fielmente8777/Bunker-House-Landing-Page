"use client";
import { countries } from "@/data/countryCode";
// import { getDateInputLimits } from "@/utils/getDateInputLimits";
import axios from "axios";
import React, { ChangeEvent, useRef, useState } from "react";

const CheckInOutForm = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  // const checkInRef = useRef<HTMLInputElement | null>(null);
  // const checkInOutRef = useRef<HTMLInputElement | null>(null);
  const [countryCode, setCountryCode] = useState("+91"); // Default country code
  // const { min } = getDateInputLimits({
  //   showPast: false,
  // });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    fullName: "",
    PhoneNumber: "",
    EmailId: "",
    message: ""
  });

  const [error, setError] = useState({
    checkIn: "",
    checkOut: "",
    fullName: "",
    PhoneNumber: "",
    EmailId: "",
    message: ""
  });

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePhone = (phone: string) => {
    const re = /^[0-9]{10,15}$/;
    return re.test(phone);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (error[name as keyof typeof error]) {
      setError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      checkIn: "",
      checkOut: "",
      fullName: "",
      PhoneNumber: "",
      EmailId: "",
      message: "",
    };


    if (!formData.fullName.trim()) {
      newErrors.fullName = "Name is required";
      isValid = false;
    }

    if (!formData.EmailId.trim()) {
      newErrors.EmailId = "Please enter your email";
      isValid = false;
    } else if (!validateEmail(formData.EmailId)) {
      newErrors.EmailId = "Please enter a valid email";
      isValid = false;
    }

    if (!formData.PhoneNumber.trim()) {
      newErrors.PhoneNumber = "phone number is required";
      isValid = false;
    } else if (!validatePhone(formData.PhoneNumber)) {
      newErrors.PhoneNumber = "phone number must be 10 digits";
      isValid = false;
    }

    if (!formData.checkIn.trim()) {
      newErrors.checkIn = "check-in date is required";
      isValid = false;
    }

    if (!formData.checkOut.trim()) {
      newErrors.checkOut = "check-out date is required";
      isValid = false;
    }

    setError(newErrors);
    return isValid;
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { data } = await axios.post(
        "https://nexon.eazotel.com/eazotel/addcontacts",
        {
          Domain: "testgrm", // Replace with your actual domain value
          email: formData?.EmailId,
          Name: formData?.fullName,
          Contact: formData?.PhoneNumber, // Combine country code and phone number
          Description: `Check-in ${formData?.checkIn}, Check-out: ${formData?.checkOut},`,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (data.Status) {
        setFormData({
          checkIn: "",
          checkOut: "",
          fullName: "",
          PhoneNumber: "",
          EmailId: "",
          message: ""
        });
        setSubmitSuccess(true);
        setTimeout(() => setSubmitSuccess(false), 3000);
      } else {
        setFormData({
          checkIn: "",
          checkOut: "",
          fullName: "",
          PhoneNumber: "",
          EmailId: "",
          message: ""
        });
        alert("Something went wrong!");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };


  if (submitSuccess) { }
  return (

    <>

      <form
        onSubmit={handleFormSubmit}
        className={`bg-ternory text-white px-4 py-5 border flex flex-col gap-4`}
        ref={formRef}
      >
        <div className="border-ligth  border h-full flex flex-col items-center">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name*"
            value={formData.fullName}
            onChange={handleInputChange}
            className="outline-none border-none w-full placeholder:text-[#4C4C4C] text-ligth py-4 px-2 h-full bg-transparent barlow"
          />
          {/* {error.fullName && (
            <span className="text-red-500 text-xs">{error.fullName}</span>
          )} */}
        </div>

        <div className="border-ligth  border w-full flex flex-col items-center ">
          <div className="flex gap-2 text-base">
            <select
              id="countryCode"
              name="countryCode"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className={` bg-transparent rounded-lg text-ligth focus:outline-none ps-2`}
              style={{ width: `${countryCode.length * 3.9}ch` }}
            >
              {countries.map((country, index) => (
                <option
                  key={index}
                  value={country.code}
                  className="text-black bg-gray-100"
                >
                  {`${country.code} ${country.name}`}
                </option>
              ))}
            </select>

            <input
              type="number"
              id="PhoneNumber"
              name="PhoneNumber"
              placeholder="Mobile number*"
              value={formData.PhoneNumber}
              onChange={handleInputChange}
              className="w-full bg-transparent border-l border-light px-2 py-3 placeholder:text-[#4C4C4C] text-ligth no-spinner focus:outline-none"
            />
          </div>
          {error.PhoneNumber && (
            <span className="text-red-500 text-xs">{error.PhoneNumber}</span>
          )}
        </div>

        <div className="border-ligth  border h-full flex flex-col items-center">
          <input
            type="text"
            name="EmailId"
            placeholder="Email Id*"
            value={formData.EmailId}
            onChange={handleInputChange}
            className="outline-none border-none w-full placeholder:text-[#4C4C4C] text-ligth py-4 px-2 h-full bg-transparent barlow"
          />
          {error.EmailId && (
            <span className="text-red-500 text-xs">{error.EmailId}</span>
          )}
        </div>

        {/* <div className="border-ligth  border relative flex flex-col items-center">
          <input
            type="date"
            placeholder="Check in"
            name="checkIn"
            min={min}
            // ref={checkInRef}
            onChange={handleInputChange}
            // className={`outline-none border-none w-full px-2 bg-transparent pointer-events-auto text-xs barlow opacity-0`}
            // className="outline-none border-none w-full placeholder:text-[#4C4C4C] pointer-events-auto text-ligth py-4 px-2 h-full bg-transparent barlow opacity-0"
            className="outline-none border-none w-full placeholder:text-[#4C4C4C]  text-ligth py-4 px-2 h-full bg-transparent barlow "
          />
          <span
            className={`absolute h-full w-full flex items-center text-[#4C4C4C] justify-start px-2 cursor-pointer pointer-events-auto barlow font-normal`}
            onClick={() => {
              checkInRef?.current?.showPicker();
            }}
          >
            {formData?.checkIn ? formData?.checkIn : "Check In*"}
          </span>
          {error.checkIn && (
            <span className="text-red-500 text-xs">{error.checkIn}</span>
          )}
        </div>

        <div className="border-ligth  border flex flex-col items-center relative">
          <input
            type="date"
            name="checkOut"
            min={min}
            ref={checkInOutRef}
            onChange={handleInputChange}
            // className={`outline-none border-none w-full  px-2 bg-transparent pointer-events-auto text-xs opacity-0`}
            className="outline-none border-none w-full placeholder:text-[#4C4C4C] pointer-events-auto text-ligth py-4 px-2 h-full bg-transparent barlow opacity-0"

          />
          <span
            className={`absolute flex w-full h-full items-center text-[#4C4C4C] justify-start cursor-pointer pointer-events-auto px-2 barlow font-normal barlow`}
            onClick={() => {
              checkInOutRef?.current?.showPicker();
            }}
          >
            {formData?.checkOut ? formData?.checkOut : "Check Out*"}
          </span>
          {error.checkOut && (
            <span className="text-red-500 text-xs">{error.checkOut}</span>
          )}
        </div> */}

        <div className="border-ligth  border h-full flex flex-col items-center">
          <textarea
            name="message"
            placeholder="Enquiry now to get additional discounts!*"
            value={formData.message}
            rows={3}
            onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
            className="outline-none border-none w-full placeholder:text-[#4C4C4C] text-ligth py-4 px-2 h-full bg-transparent barlow"
          />

        </div>

        <button
          className={`raleway  bg-secondary text-white hover:bg-secondary/80 flex justify-center items-center gap-1 py-3 px- font-semibold `}
        >
          {/* {formRes ? "Loading...." : "Book Now"} */}
          {isSubmitting ? "Loading...." : "Book Now"}
        </button>
      </form>

      {/* // <form
    //   onSubmit={handleSubmit}
    //   className="flex flex-col h-full gap-4 bg-bg2 max-md:px-4 p-6 text-base w-full"
    //   id="contact"
    // >
    //   <h3 className="text-xl lg:text-[2rem]/[2.5rem] font-normal text-white">
    //     Contact Us Now!
    //   </h3>

    //   {formData.map((data, index) => (
    //     <div key={index} className="flex flex-col gap-1 ">
    //       <div className="flex gap-2 bg-bg2 border border-dark-light-text rounded-none">
    //         {data.tag === "div"
    //           ? data.content
    //           : React.createElement(data.tag, {
    //             id: data.name,
    //             type: data.type,
    //             name: data.name,
    //             value: data.value,
    //             onChange: data.onChange,
    //             placeholder: data.placeholder,
    //             required: data.required,
    //             autoComplete: "off",
    //             spellCheck: "false",
    //             rows: "3",
    //             className:
    //               "w-full bg-transparent no-spinner p-3 resize-none text-light focus:outline-none valid:outline-blue-primary invalid:outline-Saffron-primary placeholder:text-ligth text-ligth",
    //           })}
    //       </div>
    //       {data.name === "phone" && errorMessage && (
    //         <p className="text-sm text-red-500 mt-2">{errorMessage}</p>
    //       )}
    //       {data.name === "email" && emailErrorMessage && (
    //         <p className="text-sm text-red-500 mt-2">{emailErrorMessage}</p>
    //       )}
    //     </div>
    //   ))}

    //   <button
    //     className={`raleway  bg-secondary text-white hover:bg-secondary/80 flex justify-center items-center gap-1 py-3 px- font-semibold `}
    //   >
    //     {formRes ? "Loading...." : "Book Now"}
    //   </button>
    // </form> */}
    </>

  );
};

export default CheckInOutForm;
