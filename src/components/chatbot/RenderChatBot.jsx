"use client";
import React, { use } from "react";
import ChatbotWidget from "./ChatbotWidget.jsx";
import axios from "axios";
import { usePathname } from "next/navigation.js";



const RenderChatBot = () => {
  const pathName = usePathname();
  const welcomeMessage =
    " Welcome to The Bunker House, How can I help you today?.";
  const thankYouMessage = `Thank you so much for filling up the details, one of our representative will speak to you as soon as possible!`;

  const messageFlows = [
    { key: "name", question: "What's your Name?", type: "text" },
    { key: "email", question: "What's your Email ?", type: "email" },
    { key: "phone", question: "What's your Phone Number?", type: "number" },
    { key: "check-in", question: "Check-in date!", type: "date" },
    { key: "check-out", question: "Check-out date!", type: "date" },
    { key: "number of guest", question: "Number of guest!", type: "text" },
  ];

  const handleSumbit = async (formData) => {
    // Extract the known fields
    const { name, email, phone, ...otherFields } = formData;
    const description = Object.entries(otherFields)
      .map(([key, value]) => `${key}: ${value}`)
      .join(",");

    try {
      const { data } = await axios.post(
        "https://nexon.eazotel.com/eazotel/addcontacts",
        {
          Domain: "thebunkerhouse",
          Contact: `${phone}`,
          email: `${email}`,
          Description: description,
          Name: `${name}`,
          Remark: "",
          Subject: null,
          created_from: "Chatbot",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (data?.Status) {
        window.open("/thank-you", "_blank");
      }
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (pathName === "/thank-you/") {
    return null;
  }

  return (
    <div>
      <ChatbotWidget
        onSubmit={handleSumbit}
        messages={welcomeMessage}
        finalMessage={thankYouMessage}
        messageFlows={messageFlows}
        title="The Bunker House"
        theme={"#37a08c"}
        openInterval={2000}
        logo={"/logo 1.png"}
      />
    </div>
  );
};

export default RenderChatBot;
