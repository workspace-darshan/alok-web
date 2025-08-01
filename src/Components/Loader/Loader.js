import React from "react";
import "./Loader.css"; // Create a CSS file for styling

const Loader = () => {
    return (
        <div className="loader-container">
            <div className="spinner"></div>
            <p>Loading...</p>
        </div>
    );
};

export default Loader;
