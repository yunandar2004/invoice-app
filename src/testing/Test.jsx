"use client";
import React, { useEffect, useState } from "react";

const Test = () => {
  const [show, setShow] = useState(true);
  useEffect(() => {
    console.log("hello");
    return () => {
      console.log("Clean Up runs");
    };
  }, [show]);

  useEffect(() => {
    const handleScroll = () => console.log("Scrolling...");

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll); // cleanup
    };
  }, []);

  return (
    <div className="h-screen">
      {/* <button onClick={() => setShow(!show)}>Toggle</button>
      {show && <p>Hello World</p>} */}
      hello
    </div>
  );
};

export default Test;
