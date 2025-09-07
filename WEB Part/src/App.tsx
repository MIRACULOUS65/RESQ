//
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Import components
import Home from './components/Home/Home'
import RTM from './components/RTM/RTM'
import TeamCoo from './components/TeamCoo/TeamCoo'
import About from './components/About/About'
import Prediction from './components/Prediction/Prediction'
import UserProfile from './components/UserProfile'
import { SignedIn, SignedOut, SignIn, SignUp, RedirectToSignIn } from '@clerk/clerk-react'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sign-in" element={<SignIn routing="path" path="/sign-in" afterSignInUrl="/" />} />
        <Route path="/sign-up" element={<SignUp routing="path" path="/sign-up" afterSignUpUrl="/" />} />
        <Route path="/rtm" element={
          <>
            <SignedIn>
              <RTM />
            </SignedIn>
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          </>
        } />
        <Route path="/team" element={
          <>
            <SignedIn>
              <TeamCoo />
            </SignedIn>
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/prediction" element={
          <>
            <SignedIn>
              <Prediction />
            </SignedIn>
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          </>
        } />
        <Route path="/profile" element={
          <>
            <SignedIn>
              <UserProfile />
            </SignedIn>
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          </>
        } />
      </Routes>
    </Router>
  )
}

export default App
