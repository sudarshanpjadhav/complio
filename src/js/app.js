/**
 * Complio - Compliance Hub
 * Main Application Logic
 */

// Import necessary modules
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { Noxen } from './components/Noxen';

// Load environment variables
const { REACT_APP_API_URL } = process.env;

/**
 * Main App Component
 * @returns {JSX.Element} The main application UI
 */
const App = () => {
  const location = useLocation();
  const [businessInfo, setBusinessInfo] = useState(null);
  const [complianceData, setComplianceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch business information and compliance data
   */
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch business information from the API
        const businessResponse = await axios.get(`${REACT_APP_API_URL}/business`);
        setBusinessInfo(businessResponse.data);

        // Fetch compliance data from the API
        const complianceResponse = await axios.get(`${REACT_APP_API_URL}/compliance`);
        setComplianceData(complianceResponse.data);

        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [location.pathname]);

  /**
   * Render the main application UI
   */
  return (
    <div className="min-h-screen bg-noxen-beige text-noxen-brown">
      <Noxen.Navbar />

      {loading ? (
        <div className="flex justify-center items-center h-screen">
          <Noxen.Spinner />
        </div>
      ) : error ? (
        <div className="flex justify-center items-center h-screen">
          <Noxen.Alert type="error">{error}</Noxen.Alert>
        </div>
      ) : (
        <div className="container mx-auto py-8">
          <Noxen.Heading>Welcome to Complio</Noxen.Heading>
          <Noxen.Paragraph>
            Your one-stop compliance hub for your small business.
          </Noxen.Paragraph>

          <div className="mt-8">
            <Noxen.Card>
              <Noxen.CardHeader>Business Information</Noxen.CardHeader>
              <Noxen.CardBody>
                <p>Name: {businessInfo.name}</p>
                <p>Industry: {businessInfo.industry}</p>
                <p>Location: {businessInfo.address}</p>
              </Noxen.CardBody>
            </Noxen.Card>
          </div>

          <div className="mt-8">
            <Noxen.Card>
              <Noxen.CardHeader>Compliance Overview</Noxen.CardHeader>
              <Noxen.CardBody>
                <p>Total Regulations: {complianceData.totalRegulations}</p>
                <p>Compliant: {complianceData.compliant}</p>
                <p>Non-Compliant: {complianceData.nonCompliant}</p>
              </Noxen.CardBody>
            </Noxen.Card>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;