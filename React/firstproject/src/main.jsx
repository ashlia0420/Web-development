import { createRoot } from 'react-dom/client'

import App from './App.jsx'


// it creates a connection between the html file and real application
createRoot(document.getElementById('root')).render(<App />)

// createRoot(document.getElementById('root'))--here we are gtting empty element
// render(<App />)  ---this will inject the element from App into that empty space

// step1: getting the div element
// document.getElementById('root') 

