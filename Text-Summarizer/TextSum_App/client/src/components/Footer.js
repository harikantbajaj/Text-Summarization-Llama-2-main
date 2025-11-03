import React from 'react'

const Footer = () => {
  const today = new Date();
  const year = today.getFullYear();
  
  return (
    <footer className="m-4">
        <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
            <div className="sm:flex sm:items-center sm:justify-between">
                <a href="https://flowbite.com/" className="flex items-center mb-4 sm:mb-0">
                    <img src="https://flowbite.com/docs/images/logo.svg" className="h-8 mr-3" alt="Flowbite Logo" />
                    <span className="self-center text-2xl font-semibold whitespace-nowrap text-gray-100">Susceptibility Scanner</span>
                </a>
                <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-300 sm:mb-0">
                    <li>
                        <a href="#" className="mr-4 hover:underline hover:text-white md:mr-6 transition-colors">About</a>
                    </li>
                    <li>
                        <a href="#" className="mr-4 hover:underline hover:text-white md:mr-6 transition-colors">Privacy Policy</a>
                    </li>
                    <li>
                        <a href="#" className="mr-4 hover:underline hover:text-white md:mr-6 transition-colors">Licensing</a>
                    </li>
                    <li>
                        <a href="#" className="hover:underline hover:text-white transition-colors">Contact</a>
                    </li>
                </ul>
            </div>
            <hr className="my-6 border-gray-700 sm:mx-auto lg:my-8" />
            <span className="block text-sm text-gray-400 sm:text-center">© {year} <a href="#" className="hover:underline hover:text-gray-200 transition-colors">SecureScanner™</a>. All Rights Reserved.</span>
        </div>
    </footer>
  )
}

export default Footer