import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import EcommerceWebsite from './App.jsx' 
import Chatbot from './Chatbot.jsx';


function App() {
  const apiKey = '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'; 
}
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <EcommerceWebsite /> 
    <Chatbot />
  </React.StrictMode>
)
