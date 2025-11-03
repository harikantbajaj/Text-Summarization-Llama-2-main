import React, { useState } from 'react';
import axios from 'axios';
import { ThreeCircles } from 'react-loader-spinner'

const RequestImg = () => {
  const [file, setFile] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleFileUpload = () => {
    if (!file) {
      setError('No file selected.');
      return;
    }
    const formData = new FormData();
    formData.append('file', file);
    let web = 'http://127.0.0.1:5000/img'
    setLoading(true); 
    axios.post(web, formData)
      .then(response => {
        setLoading(false);
        if (response.data.error) {
          setError(response.data.error);
          setScanResult(null);
        } 
        else {
          setError(null);
          setScanResult(response.data.result);
        }
      })
      .catch(error => {
        setLoading(false);
        console.error(error);
        setError('An error occurred during the scan.');
        setScanResult(null);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full lg:max-w-xl p-6 space-y-8 sm:p-8 bg-gray-800 rounded-lg shadow-2xl border border-gray-700">
        <h2 className="text-center mb-8 text-2xl font-bold text-gray-100">Optical Character Recognition</h2>
        <div className="flex items-center mb-8">
          <input
            type="file"
            onChange={handleFileChange}
            className="mr-4 text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gray-700 file:text-gray-100 hover:file:bg-gray-600 file:cursor-pointer"
          />
          <button
            onClick={handleFileUpload}
            className="text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors"
          >
            Upload and Scan
          </button>
        </div>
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
            <div> {scanResult} </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RequestImg;