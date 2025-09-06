import React, { useState } from 'react';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { from: 'bot', text: 'Hi there! I am the EcoFinds assistant. How can I help you today? Try typing "search shoes" or "help".' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage = { from: 'user', text: input };
        const newMessages = [...messages, userMessage];
        
        // Mock bot logic
        setTimeout(() => {
            let botResponseText = "I'm sorry, I don't understand that. Try 'help' for a list of commands.";
            const lowerInput = input.toLowerCase();

            if (lowerInput.includes('help')) {
                botResponseText = 'I can help you search for items. For example, type "search for a red bicycle". The auto-listing feature is coming soon!';
            } else if (lowerInput.startsWith('search')) {
                const searchTerm = lowerInput.replace('search', '').trim();
                botResponseText = `I am now searching for "${searchTerm}". This feature will be fully integrated soon to show you results on the main page.`;
            }

            const botMessage = { from: 'bot', text: botResponseText };
            setMessages([...newMessages, botMessage]);
        }, 500);

        setMessages(newMessages);
        setInput('');
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 bg-green-600 text-white rounded-full p-4 shadow-lg hover:bg-green-700 z-50"
            >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
            </button>
        );
    }

    return (
        <div className="fixed bottom-8 right-8 w-80 h-96 bg-white rounded-lg shadow-2xl flex flex-col z-50">
            <div className="bg-gray-800 text-white p-3 flex justify-between items-center rounded-t-lg">
                <h3 className="font-bold">EcoFinds Assistant</h3>
                <button onClick={() => setIsOpen(false)} className="text-xl">&times;</button>
            </div>
            <div className="flex-grow p-3 overflow-y-auto">
                {messages.map((msg, index) => (
                    <div key={index} className={`my-2 ${msg.from === 'bot' ? 'text-left' : 'text-right'}`}>
                        <span className={`inline-block p-2 rounded-lg ${msg.from === 'bot' ? 'bg-gray-200' : 'bg-green-500 text-white'}`}>
                            {msg.text}
                        </span>
                    </div>
                ))}
            </div>
            <div className="p-2 border-t flex">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    className="flex-grow border rounded-l-md p-2 focus:outline-none"
                    placeholder="Ask me something..."
                />
                <button onClick={handleSend} className="bg-green-600 text-white px-4 rounded-r-md">Send</button>
            </div>
        </div>
    );
};
export default Chatbot;