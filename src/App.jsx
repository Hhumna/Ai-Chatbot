
import React, { useState } from "react";
import { Chat } from "./components/Chat/Chat.jsx";
import { AnimatedLogo } from "./components/AnimatedLogo/AnimatedLogo.jsx";
import { Controls } from "./components/Controls/controls.jsx";
import style from "./App.module.css";

function App() {
   const [messages, setMessages] = useState([]);
   
   const handleSendMessage = (newMessage) => {
     if (newMessage.trim()) {
       const userMessage = {
         Role: "User",
         Content: newMessage.trim()
       };
       
       setMessages(prevMessages => [...prevMessages, userMessage]);
       
       // Simulate AI response after a short delay
       setTimeout(() => {
         const aiResponse = {
           Role: "Assistant",
           Content: `I received your message: "${newMessage.trim()}". This is a demo response.`
         };
         setMessages(prevMessages => [...prevMessages, aiResponse]);
       }, 1000);
     }
   };
   
   return (
    <div className={style.App}>
      <header className={style.Header}>
        <AnimatedLogo />
          <h2 className={style.Title}> 
            AI ChatBot
          </h2>
      </header>
      <div className={style.ChatContainer}>
        <Chat messages={messages} />
      </div>
      <Controls onSendMessage={handleSendMessage} />
    </div>
  )
}

export default App
