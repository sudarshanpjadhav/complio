import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

/**
 * Main React component for the Complio application.
 * Handles routing, state management, and API interactions.
 */
const App = () => {
  const [user, setUser] = useState(null);
  const [businesses, setBusinesses] = useState([]);
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  useEffect(() => {
    // Fetch user and business data on component mount
    fetchUserData();
    fetchBusinessData();
  }, []);

  /**
   * Fetches the current user's data from the API.
   */
  const fetchUserData = async () => {
    try {
      const response = await axios.get('/api/user');
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
      toast.error('Failed to fetch user data. Please try again later.');
    }
  };

  /**
   * Fetches the current user's business data from the API.
   */
  const fetchBusinessData = async () => {
    try {
      const response = await axios.get('/api/businesses');
      setBusinesses(response.data);
    } catch (error) {
      console.error('Error fetching business data:', error);
      toast.error('Failed to fetch business data. Please try again later.');
    }
  };

  /**
   * Handles the selection of a business by the user.
   * @param {object} business - The selected business object.
   */
  const handleBusinessSelect = (business) => {
    setSelectedBusiness(business);
  };

  return (
    <Router>
      <div className="min-h-screen bg-noxen-gray-100 text-noxen-gray-800 font-noxen">
        <header className="bg-noxen-gray-900 py-4 shadow-md">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-noxen-gray-100 font-bold text-xl">
              Complio
            </Link>
            <nav>
              <ul className="flex space-x-4">
                <li>
                  <Link to="/dashboard" className="text-noxen-gray-100 hover:text-noxen-gray-300">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/compliance" className="text-noxen-gray-100 hover:text-noxen-gray-300">
                    Compliance
                  </Link>
                </li>
                <li>
                  <Link to="/settings" className="text-noxen-gray-100 hover:text-noxen-gray-300">
                    Settings
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <main className="container mx-auto py-8">
          <Switch>
            <Route path="/dashboard">
              <Dashboard user={user} businesses={businesses} onBusinessSelect={handleBusinessSelect} />
            </Route>
            <Route path="/compliance">
              <Compliance selectedBusiness={selectedBusiness} />
            </Route>
            <Route path="/settings">
              <Settings user={user} />
            </Route>
            <Route path="/">
              <Home />
            </Route>
          </Switch>
        </main>

        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </Router>
  );
};

export default App;