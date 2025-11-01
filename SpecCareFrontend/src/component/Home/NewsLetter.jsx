import { useState } from "react";

const NewsLetter = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Subscribing email:", email);
        setEmail("");
    };

    return (
        <div className="text-center py-10 flex flex-col justify-center items-center bg-[#17784b] w-2/3 mx-auto rounded-lg mb-10">
            <img className="w-50 h-32 rounded-full" src="/logo.png" alt="logo" />
            <p className="text-lg text-white mb-4">
                Stay updated with our latest news and special offers by subscribing to our newsletter!
            </p>
            <div className="flex lg:w-1/2">
                <input 
                    type="email"
                    className="w-full border border-gray-300 px-4 py-2 rounded-l-lg focus:outline-none focus:border-[#ecb31d]" 
                    placeholder="Enter your email here" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button 
                    className="border-[#ecb31d] bg-[#ecb31d] border text-white px-6 py-2 rounded-r-lg hover:bg-[#17784b] hover:text-white duration-300 transition-all" 
                    onClick={handleSubmit}
                >
                    Subscribe
                </button>
            </div>
        </div>
    );
};

export default NewsLetter;
