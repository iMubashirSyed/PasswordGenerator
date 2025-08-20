import React, { useCallback, useEffect, useRef, useState } from "react";

const App = () => {
  // useState hooks
  const [length, setlength] = useState(8);
  const [numbersAllowed, setNumbersAllowed] = useState(false);
  const [charsAllowed, setCharsAllowed] = useState(false);
  const [pass, setpass] = useState();

  // useCallback hook
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numbersAllowed) {
      str += "0123456789";
    }
    if (charsAllowed) str += "'~`!@#$%^&*()_+=[]{}/?'";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setpass(pass);
  }, [length, numbersAllowed, charsAllowed]);

  // useEffect hook for dependents
  useEffect(() => {
    passwordGenerator();
  }, [length, numbersAllowed, charsAllowed]);

  // useRef hook for copy button
  const passRef = useRef();

  const copyToClipboard = () => {
    window.navigator.clipboard.writeText(pass);
    alert("Copied to clipboard!");
  };

  // frontend
  return (
    <>
      <div className="w-full max-w-lg mx-auto shadow-md rounded-lg px-4 my-12 text-orange-500 bg-gray-500">
        <h1 className="text-center text-white my-2 text-lg">
          Password Generator
        </h1>
        <div className="flex rounded-lg overflow-hidden shadow">
          <input
            type="text"
            value={pass}
            placeholder="password"
            className="outline-none w-full py-1 px-3"
            ref={passRef}
          />
          <button
            className="bg-blue-600 hover:bg-blue-800 transition text-white mr-2"
            onClick={copyToClipboard}
          >
            Copy
          </button>
        </div>
        <div className="flex gap-x-3 my-2">
          <input
            type="range"
            min={8}
            max={25}
            value={length}
            className="cursor-pointer"
            onChange={(e) => {
              setlength(e.target.value);
            }}
          />{" "}
          <label className="text-white">Length: {length}</label>
          <input
            type="checkbox"
            defaultChecked={numbersAllowed}
            onChange={() => {
              setNumbersAllowed((prev) => !prev);
            }}
          />
          <label className="text-white">Numbers</label>
          <input
            type="checkbox"
            defaultChecked={charsAllowed}
            onChange={() => {
              setCharsAllowed((prev) => !prev);
            }}
          />
          <label className="text-white">Characters</label>
        </div>
      </div>
    </>
  );
};

export default App;
