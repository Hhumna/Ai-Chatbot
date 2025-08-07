import React from "react";
import style from "./Chat.module.css";

function Chat({ messages }) {
    return (
        <div className={style.Chat}>
            {messages.length === 0 ? (
                <div className={style.WelcomePrompt}>
                    <h2>How can I help you today?</h2>
                    <p>I'm here to assist you with any questions or tasks you might have.</p>
                </div>
            ) : (
                messages.map((msg, index) => (
                    <div key={index} className={style.Message} data-role={msg.Role}>
                        {msg.Content}
                    </div>
                ))
            )}
        </div>
    );
}

export { Chat };