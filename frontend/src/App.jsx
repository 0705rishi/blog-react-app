import React from 'react'

// Define a functional component
const App = () => {
  return (
    <div>
      <h1>AI BLOGS</h1>
      <ul>
        <li>Introduction to AI</li>
        <li>Machine Learning Basics</li>
        <li>Deep Learning Applications</li>
      </ul>
      // create form
      <form>
        <input type="text" placeholder="Enter your name" />
        <input type="email" placeholder="Enter your email" />
        <input type = "number" placeholder="Enter your phone number" />
        <textarea placeholder="Enter your message"></textarea>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}
export default App
