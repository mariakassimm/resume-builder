import React from 'react';
import { UserButton, SignedIn, SignedOut } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-black text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-2xl font-bold hover:text-gray-300 transition duration-300">
          Resume Builder
        </Link>
        <nav className="flex items-center gap-4">
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <Link to="/login" className="hover:text-gray-300 transition duration-300">
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition duration-300"
            >
              Sign Up
            </Link>
          </SignedOut>
        </nav>
      </div>
    </header>
  );
};

export default Header;
