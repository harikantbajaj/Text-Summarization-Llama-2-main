import React, { useState } from 'react';
import axios from 'axios';
import { ThreeCircles } from 'react-loader-spinner'

const formatOutput = (output) => {
  if (output) {
    const lines = output.split('\n').filter((line) => line.trim() !== '');
    const formattedOutput = lines.map((line) => line.replace(/^\s*\+\s*/, '')).join('<br>');
    return formattedOutput;
  }
  return '';
};

const RequestUrl = () => {
  const [url, setUrl] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false); 

  const handleUrlChange = (event) => {
    setUrl(event.target.value);
  };

  const handleUrlScan = () => {
    if (!url) {
      setError('Please enter a valid URL to scan.');
      return;
    }
    let web = 'http://127.0.0.1:5000/webscrap';
    setLoading(true); 
    axios
      .post(web, { url })
      .then((response) => {
        setLoading(false); 
        if (response.data.error) {
          setError(response.data.error);
          setScanResult(null);
        } 
        else 
        {
          setError(null);
          setScanResult(formatOutput(response.data));
        }
      })
      .catch((error) => {
        setLoading(false); 
        console.error(error);
        setError('An error occurred during the URL scan.');
        setScanResult(null);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full lg:max-w-xl p-6 space-y-8 sm:p-8 bg-gray-800 rounded-lg shadow-2xl border border-gray-700">
        <h2 className="text-center mb-8 text-2xl font-bold text-gray-100">Web Scraper</h2>
        <div className="flex items-center mb-8">
          <input
            type="text"
            value={url}
            onChange={handleUrlChange}
            placeholder="Enter URL"
            className="mr-4 w-4/5 px-4 py-2 bg-gray-900 border border-gray-600 text-gray-100 rounded-lg focus:ring-blue-500 focus:border-blue-500 placeholder-gray-500"
          />
          <button
            onClick={handleUrlScan}
            className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors"
          >
            Scan
          </button>
        </div>
        <h3 className="text-xl font-bold text-gray-100">Scan Result:</h3>
        {error && <div className="text-red-400 mb-8 bg-red-900/30 p-3 rounded-lg border border-red-800">{error}</div>}
        <div className="bg-gray-900 p-8 rounded-lg border border-gray-700 text-gray-100 text-sm h-[20rem] max-h-[20rem] overflow-scroll">
          {loading ? (
            <div className="text-center flex justify-center items-center h-32">
              <div className="spinner-border text-primary" role="status">
                <ThreeCircles
                  height="70"
                  width="70"
                  color="#60A5FA"
                  wrapperStyle={{}}
                  wrapperClass=""
                  visible={true}
                  ariaLabel="three-circles-rotating"
                  outerCircleColor=""
                  innerCircleColor=""
                  middleCircleColor=""
                />
              </div>
            </div>
          ) : (
              <p dangerouslySetInnerHTML={{ __html: scanResult}} />
          )}
        </div>
      </div>
    </div>
  )
};

export default RequestUrl;