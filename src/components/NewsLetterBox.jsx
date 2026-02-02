import React from "react";

const NewsLetterBox = () => {

    const onSubmitHandler = (event) => {
        event.preventDefault();
    }
    return (
        <div className="text-center">
            <p className="text-2xl font-medium text-gray-800">Subscribe Now & Get 20% Off</p>
            <p className="text-gray-400 mt-3">
                Step behind the velvet rope—discover secrets, new arrivals, and quiet drops reserved for our insiders.
            </p>
            <form action="https://api.web3forms.com/submit" method="POST" onSubmit={onSubmitHandler} className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3">
                <input type="hidden" name="access_key" value="8bdf464d-01db-4c8e-bb78-3a9d261505aa"></input>
                <input className="w-full sm:flex-1 outline-none" type="email" placeholder="Enter your email" required/>
                <button type="submit" className="bg-black text-white text-xs px-10 py-4">SUBSCRIBE</button>
            </form>
        </div>
    )
}

export default NewsLetterBox;