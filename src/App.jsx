import React, { useCallback, useState } from 'react'


const App = () => {

  const [length, setlength] = useState(8);
  const [numbersAllowed, setNumbersAllowed] = useState(false)
  const [charsAllowed, setCharsAllowed] = useState(false)
  const [pass, setpass] = useState()

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numbersAllowed) {
      str += "0123456789"
    }
    if (charsAllowed) str += "'~`!@#$%^&*()_+=[]{}/?'"
    for (let i = 1; i <= array.length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass = str.charAt(char)
    }
  }, [length, numbersAllowed, charsAllowed, setpass])


  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-500' ><h1 className='text-center text-white'>Password Generator</h1>
    <div className='flex rounded-lg overflow-hidden shadow'> 
      <input type="text" value={pass} placeholder='password' className='outline-none w-full py-1 px-3'/>
    <button className='bg-blue-600 text-white'>Copy</button>
    </div>
    <div>
      
    </div>
    </div>
    </>
  )
}

export default App