import React from 'react';
import { Link } from 'react-router-dom';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';

const AuthButtons: React.FC = () => {
  return (
    <div className="flex items-center">
      <SignedOut>
        <SignInButton mode="redirect">
          <button className="bg-gradient-to-r from-cyan-500 to-teal-400 text-white font-bold py-2 px-5 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300">
            Sign in
          </button>
        </SignInButton>
      </SignedOut>
      <SignedIn>
        <div className="flex items-center space-x-3">
          <Link to="/profile" className="text-cyan-300 hover:text-cyan-400 transition-colors mr-3">
            Profile
          </Link>
          <UserButton afterSignOutUrl="/" />
        </div>
      </SignedIn>
    </div>
  );
};

export default AuthButtons;


