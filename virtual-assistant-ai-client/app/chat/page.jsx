"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function ChatPage() {
  const [messages, setMessages] = useState("");
  const [inputText, setInputText] = useState("");
  const [error, setError] = useState("");
  const steps = messages.length;
  const typewriterAnimation = `typewriter 2s steps(${steps}) forwards`;
  const caretAnimation = `typewriter 2s steps(${steps}) forwards, blink 1s steps(${steps}) infinite 2s`;

  const handSendMessage = () => {
    // Move the async operation into a separate function
    const sendMessageAsync = async () => {
      try {
        const response = await fetch(
          `https://static-lindsy-ferdinandamos-7bacf700.koyeb.app/answer`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              input_str: inputText,
            }),
          }
        );

        if (response.status === 200) {
          const data = await response.json();
          console.log(data.Answer);
          setMessages(data.Answer);
          setInputText(""); // Clear input field after sending message
        } else {
          setError("Failed to fetch response.");
        }
      } catch (error) {
        setError("Failed to send message.");
      }
    };

    if (inputText.trim()) {
      sendMessageAsync(); // Call the async function
    }
  };

  return (
    <main className="container bg-white flex flex-col border border-2">
      <div className="flex-grow overflow-auto p-5 border border-2">
        <div className="flex flex-col items-center border border-2">
          
            {/* <div className="w-full p-10 border border-2 border-red-600"> */}
            <Card className="w-full p-10 border border-2 border-red-600">
              <CardHeader>
                <CardTitle>Virtual Assistant AI</CardTitle>
                <CardDescription>Card Description</CardDescription>
              </CardHeader>
              <div className="p-10">
                <p
                  style={{
                    "--typewriter-animation": typewriterAnimation,
                    "--caret-animation": caretAnimation,
                  }}
                  className="relative font-poppins
                    before:inset-0 before:animate-[var(--typewriter-animation)] before:bg-white
                    after:inset-0 after:w-[0.125em] after:animate-[var(--caret-animation)] after:bg-black"
                >
                  {messages}
                </p>
              </div>
            </Card>
          
        </div>
      </div>
      <div className="fixed bottom-0 left-0 w-full bg-white px-48 py-4 flex items-center justify-center shadow-lg border border-2">
        <Input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Kirim pesan Virtual Assistant AI"
          className="flex-grow mr-2"
        />
        <Button
          onClick={handSendMessage}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Send
        </Button>
      </div>
    </main>
  );
}
