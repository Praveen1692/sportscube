import React from 'react'
import LoginSelection from './Pages/LoginSelection'
import Home from "./Components/Home/Home.jsx"
import Booking from "./Components/Booking/Booking.jsx"
import { Routes, Route } from "react-router-dom"

import AccountDetails from "./Components/AccountDetails/AccountDetails.jsx"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment" element={<AccountDetails />} />
      </Routes>
    </>
  )
}

export default App