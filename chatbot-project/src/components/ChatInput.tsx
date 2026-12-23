import dayjs from 'dayjs';
import { useState, type ReactNode } from 'react'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';
import LoadingSpinner from '../assets/loading-spinner.gif';

type ChatMessages = {
    id: string;
    message: ReactNode;
    sender: string;
    time?: number;
  }[];

type ChatInputProps = {
  chatMessages: ChatMessages;
  setChatMessages: (chatMessages: ChatMessages) => void;
}

// type Event = {
//   target: {
//     value: string;
//   };
//   key: string;
// };

export function ChatInput({ chatMessages, setChatMessages }: ChatInputProps) {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(event: {target: {value: string}}) { 
    setInputText(event.target.value);
  }

  async function sendMessage() {


    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ];

    setChatMessages([
      ...newChatMessages,
      {
        message: <img src={LoadingSpinner} className="loading-spinner" />,
        sender: 'robot',
        id: crypto.randomUUID(),
      }
    ]);

    setInputText('');

    setIsLoading(true);

    const response = await Chatbot.getResponseAsync(inputText);
    //console.log(response);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID(),
        time: dayjs().valueOf()
      }
    ]);

    setIsLoading(false);

  }


  function keyPressed(event: {key: string}) {
    if (event.key === 'Enter') {
      sendMessage();
    }
    if (event.key === 'Escape') {
      setInputText('');
    }
  }

  function clearMessages() {
    setChatMessages([]);
  }

  return (
    <div
      className="chat-input-container"
    >
      <input
        className="chat-input"
        placeholder="Send a message to Chatbot"
        size={30}
        onChange={saveInputText}
        value={inputText}
        onKeyDown={keyPressed}
        disabled={isLoading}
      />
      <button
        onClick={sendMessage}
        className="send-button"
        disabled={isLoading || inputText === ''}
      >Send</button>
      <button
        onClick={clearMessages}
        className="clear-button"
      >Clear</button>
    </div>
  );
}