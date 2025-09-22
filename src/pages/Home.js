import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  
  // State for API data and loading states
  const [apiData, setApiData] = useState({
    rainfallData: null,
    costAnalysis: null,
    governmentSchemes: null,
    futureFeatures: null
  });
  
  const [loading, setLoading] = useState({
    rainfall: false,
    cost: false,
    schemes: false,
    future: false
  });
  
  const [userInput, setUserInput] = useState({
    address: 'Chennai, Tamil Nadu',
    state: 'Tamil Nadu',
    roofArea: 100,
    roofType: 'Concrete',
    waterRate: 0.05,
    maintenanceRate: 0.02,
    systemEfficiency: 0.85
  });


  // API base URL
  const API_BASE_URL = 'http://localhost:8000/api/v1';

  // Function to make API calls
  const callAPI = async (endpoint, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`Error calling ${endpoint}:`, error);
      throw error;
    }
  };


  // API call functions
  const getRainfallData = () => {
    // Navigate to rainfall analysis page with user input data
    navigate('/rainfall-analysis', { 
      state: { userInput } 
    });
  };

  const getCostAnalysis = () => {
    // Navigate to cost analysis page with user input data
    navigate('/cost-analysis', { 
      state: { userInput } 
    });
  };

  const getGovernmentSchemes = async () => {
    setLoading(prev => ({ ...prev, schemes: true }));
    try {
      const data = {
        location: {
          address: userInput.address,
          state_name: userInput.state
        },
        system_config: {
          roof_area: userInput.roofArea,
          roof_type: userInput.roofType,
          water_rate: userInput.waterRate,
          maintenance_rate: userInput.maintenanceRate,
          system_efficiency: userInput.systemEfficiency
        }
      };
      
      const result = await callAPI('government-schemes', data);
      setApiData(prev => ({ ...prev, governmentSchemes: result }));
    } catch (error) {
      alert('Error fetching government schemes. Please try again.');
    } finally {
      setLoading(prev => ({ ...prev, schemes: false }));
    }
  };

  const getFutureFeatures = async () => {
    setLoading(prev => ({ ...prev, future: true }));
    try {
      const data = {
        location: {
          address: userInput.address,
          state_name: userInput.state
        },
        system_config: {
          roof_area: userInput.roofArea,
          roof_type: userInput.roofType,
          water_rate: userInput.waterRate,
          maintenance_rate: userInput.maintenanceRate,
          system_efficiency: userInput.systemEfficiency
        }
      };
      
      const result = await callAPI('future-features', data);
      setApiData(prev => ({ ...prev, futureFeatures: result }));
    } catch (error) {
      alert('Error fetching future features. Please try again.');
    } finally {
      setLoading(prev => ({ ...prev, future: false }));
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Rainwater Harvesting & Artificial Recharge</h1>
            <p>
              Sustainable water management solutions for a better tomorrow. 
              Learn how to conserve and recharge groundwater through innovative 
              rainwater harvesting techniques.
            </p>
            <div className="hero-buttons">
              <Link to="/about" className="btn btn-primary">
                Learn More
              </Link>
              <Link to="/signup" className="btn btn-secondary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Rainwater Harvesting?</h2>
          <p className="section-subtitle">
            Discover the benefits of implementing rainwater harvesting systems 
            in your community and contribute to sustainable water management.
          </p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💧</div>
              <h3>Water Conservation</h3>
              <p>
                Collect and store rainwater during monsoon seasons to reduce 
                dependency on municipal water supply and groundwater.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🌱</div>
              <h3>Groundwater Recharge</h3>
              <p>
                Implement artificial recharge techniques to replenish 
                groundwater aquifers and maintain water table levels.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Cost Effective</h3>
              <p>
                Reduce water bills and save money while contributing to 
                environmental sustainability through simple techniques.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Environmental Impact</h3>
              <p>
                Reduce soil erosion, prevent flooding, and contribute to 
                overall environmental health through water conservation.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🏠</div>
              <h3>Easy Implementation</h3>
              <p>
                Simple and cost-effective solutions that can be implemented 
                in homes, schools, offices, and communities.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Data Monitoring</h3>
              <p>
                Track water collection, usage, and savings with our 
                monitoring tools and analytics dashboard.
              </p>
            </div>
          </div>
        </div>
      </section> */}


      {/* Explore Features Section */}
      <section className="explore-features">
        <div className="container">
          <h2 className="section-title">Explore Our Features</h2>
          <p className="section-subtitle">
            Discover the comprehensive tools and resources we offer to help you 
            implement effective rainwater harvesting solutions.
          </p>
          
          {/* Configuration Panel */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '30px',
            borderRadius: '15px',
            marginBottom: '40px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            color: 'white'
          }}>
            <h3 style={{ 
              textAlign: 'center', 
              marginBottom: '25px', 
              fontSize: '1.5rem',
              fontWeight: '600'
            }}>
              ⚙️ Configure Your Analysis
            </h3>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              alignItems: 'end'
            }}>
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: '500',
                  fontSize: '0.9rem'
                }}>
                  📍 Address
                </label>
                <input
                  type="text"
                  placeholder="Enter your address"
                  value={userInput.address}
                  onChange={(e) => setUserInput(prev => ({ ...prev, address: e.target.value }))}
                  style={{
                    padding: '12px 15px',
                    border: 'none',
                    borderRadius: '8px',
                    width: '100%',
                    fontSize: '0.95rem',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onBlur={(e) => e.target.style.transform = 'translateY(0)'}
                />
              </div>
              
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: '500',
                  fontSize: '0.9rem'
                }}>
                  🗺️ State
                </label>
                <select
                  value={userInput.state}
                  onChange={(e) => setUserInput(prev => ({ ...prev, state: e.target.value }))}
                  style={{
                    padding: '12px 15px',
                    border: 'none',
                    borderRadius: '8px',
                    width: '100%',
                    fontSize: '0.95rem',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    outline: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onBlur={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Kerala">Kerala</option>
                  <option value="West Bengal">West Bengal</option>
                </select>
              </div>
              
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: '500',
                  fontSize: '0.9rem'
                }}>
                  🏠 Roof Area (sq.m)
                </label>
                <input
                  type="number"
                  placeholder="100"
                  value={userInput.roofArea}
                  onChange={(e) => setUserInput(prev => ({ ...prev, roofArea: parseInt(e.target.value) || 100 }))}
                  style={{
                    padding: '12px 15px',
                    border: 'none',
                    borderRadius: '8px',
                    width: '100%',
                    fontSize: '0.95rem',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onBlur={(e) => e.target.style.transform = 'translateY(0)'}
                />
              </div>
              
              <div>
                <label style={{ 
                  display: 'block', 
                  marginBottom: '8px', 
                  fontWeight: '500',
                  fontSize: '0.9rem'
                }}>
                  🏗️ Roof Type
                </label>
                <select
                  value={userInput.roofType}
                  onChange={(e) => setUserInput(prev => ({ ...prev, roofType: e.target.value }))}
                  style={{
                    padding: '12px 15px',
                    border: 'none',
                    borderRadius: '8px',
                    width: '100%',
                    fontSize: '0.95rem',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    outline: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => e.target.style.transform = 'translateY(-2px)'}
                  onBlur={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <option value="Concrete">Concrete</option>
                  <option value="Metal">Metal</option>
                  <option value="Tiled">Tiled</option>
                  <option value="Thatched">Thatched</option>
                  <option value="Asbestos">Asbestos</option>
                  <option value="Slate">Slate</option>
                </select>
              </div>
            </div>
            
            <div style={{
              textAlign: 'center',
              marginTop: '20px',
              padding: '15px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '8px',
              backdropFilter: 'blur(10px)'
            }}>
              <p style={{ margin: '0', fontSize: '0.9rem', opacity: 0.9 }}>
                💡 Configure your location and system parameters above, then click any analysis button below to get started
              </p>
            </div>
          </div>
          
          <div className="explore-grid">
            {/* Card 1: Rainfall & Groundwater Analysis */}
            <div className="explore-card" style={{ 
              border: apiData.rainfallData ? '2px solid #4CAF50' : '1px solid #ddd',
              position: 'relative'
            }}>
              <div className="explore-icon">🌧️</div>
              <h3>Rainfall & Groundwater Analysis</h3>
              <p>
                Get comprehensive rainfall data, soil analysis, and groundwater 
                information for your location. Understand your water harvesting potential.
              </p>
              
              <button 
                onClick={getRainfallData}
                disabled={loading.rainfall}
                style={{
                  background: loading.rainfall ? '#ccc' : '#4CAF50',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: loading.rainfall ? 'not-allowed' : 'pointer',
                  marginTop: '10px',
                  width: '100%'
                }}
              >
                {loading.rainfall ? 'Loading...' : 'Analyze Location'}
              </button>
            </div>
            
            {/* Card 2: Cost Analysis */}
            <div className="explore-card" style={{ 
              border: apiData.costAnalysis ? '2px solid #2196F3' : '1px solid #ddd',
              position: 'relative'
            }}>
              <div className="explore-icon">💰</div>
              <h3>Cost Analysis & Financial Projections</h3>
              <p>
                Get detailed cost breakdown, financial projections, and ROI analysis 
                for your rainwater harvesting system investment.
              </p>
              
              <button 
                onClick={getCostAnalysis}
                disabled={loading.cost}
                style={{
                  background: loading.cost ? '#ccc' : '#2196F3',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: loading.cost ? 'not-allowed' : 'pointer',
                  marginTop: '10px',
                  width: '100%'
                }}
              >
                {loading.cost ? 'Loading...' : 'Calculate Costs'}
              </button>
            </div>
            
            {/* Card 3: Government Schemes */}
            <div className="explore-card" style={{ 
              border: apiData.governmentSchemes ? '2px solid #FF9800' : '1px solid #ddd',
              position: 'relative'
            }}>
              <div className="explore-icon">🏛️</div>
              <h3>Government Schemes & Subsidies</h3>
              <p>
                Discover available government schemes, subsidies, and financial 
                assistance programs for rainwater harvesting projects.
              </p>
              
              <button 
                onClick={getGovernmentSchemes}
                disabled={loading.schemes}
                style={{
                  background: loading.schemes ? '#ccc' : '#FF9800',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: loading.schemes ? 'not-allowed' : 'pointer',
                  marginTop: '10px',
                  width: '100%'
                }}
              >
                {loading.schemes ? 'Loading...' : 'Check Schemes'}
              </button>
            </div>
            
            {/* Card 4: Future Features */}
            <div className="explore-card" style={{ 
              border: apiData.futureFeatures ? '2px solid #9C27B0' : '1px solid #ddd',
              position: 'relative'
            }}>
              <div className="explore-icon">🚀</div>
              <h3>Future Features & Innovation</h3>
              <p>
                Explore upcoming features, advanced analytics, and innovative 
                technologies for next-generation water management.
              </p>
              
              <button 
                onClick={getFutureFeatures}
                disabled={loading.future}
                style={{
                  background: loading.future ? '#ccc' : '#9C27B0',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  cursor: loading.future ? 'not-allowed' : 'pointer',
                  marginTop: '10px',
                  width: '100%'
                }}
              >
                {loading.future ? 'Loading...' : 'Explore Future'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Analysis sections moved to separate pages */}
      {false && (
        <section 
          id="rainfall-analysis-section"
          className="rainfall-analysis" 
          style={{
            background: '#f8f9fa',
            padding: '60px 0',
            marginTop: '40px'
          }}
        >
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: '40px', color: '#2c5aa0' }}>
              🌧️ Comprehensive Rainfall Analysis
            </h2>
            
            {/* Data Source Information */}
            <div style={{
              background: '#e3f2fd',
              padding: '15px',
              borderRadius: '8px',
              borderLeft: '4px solid #2196F3',
              marginBottom: '30px',
              textAlign: 'center'
            }}>
              <strong>📡 Data Source:</strong> {apiData.rainfallData.rainfall_data.source}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
              {/* Monthly Rainfall Pattern */}
              <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>📊 Monthly Rainfall Pattern</h3>
                
                {/* Rainfall Chart */}
                <div style={{ marginBottom: '20px' }}>
                  {Object.entries(apiData.rainfallData.rainfall_data.monthly).map(([month, rainfall]) => (
                    <div key={month} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      marginBottom: '8px',
                      padding: '8px',
                      background: `linear-gradient(90deg, #e3f2fd 0%, #e3f2fd ${(rainfall / Math.max(...Object.values(apiData.rainfallData.rainfall_data.monthly))) * 100}%, #f5f5f5 ${(rainfall / Math.max(...Object.values(apiData.rainfallData.rainfall_data.monthly))) * 100}%)`,
                      borderRadius: '4px'
                    }}>
                      <span style={{ fontWeight: 'bold' }}>{month}</span>
                      <span style={{ color: '#1976d2', fontWeight: 'bold' }}>{rainfall} mm</span>
                    </div>
                  ))}
                </div>

                {/* Key Rainfall Metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div style={{ textAlign: 'center', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                      {apiData.rainfallData.rainfall_data.annual.toLocaleString()} mm
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>Annual Rainfall</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                      {Object.keys(apiData.rainfallData.rainfall_data.monthly).reduce((a, b) => 
                        apiData.rainfallData.rainfall_data.monthly[a] > apiData.rainfallData.rainfall_data.monthly[b] ? a : b
                      )}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>Wettest Month</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                      {apiData.rainfallData.rainfall_data.rainy_days} days
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>Rainy Days/Year</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                      {(apiData.rainfallData.rainfall_data.annual / apiData.rainfallData.rainfall_data.rainy_days).toFixed(1)} mm
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>Avg Daily Rain</div>
                  </div>
                </div>
              </div>

              {/* Water Harvesting Potential */}
              <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>💧 Water Harvesting Potential</h3>
                
                {/* Monthly Harvest Chart */}
                <div style={{ marginBottom: '20px' }}>
                  {Object.entries(apiData.rainfallData.rainfall_data.monthly).map(([month, rainfall]) => {
                    const monthlyHarvest = apiData.rainfallData.water_harvesting_stats.annual_harvest * (rainfall / apiData.rainfallData.rainfall_data.annual);
                    return (
                      <div key={month} style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginBottom: '8px',
                        padding: '8px',
                        background: `linear-gradient(90deg, #e8f5e8 0%, #e8f5e8 ${(monthlyHarvest / apiData.rainfallData.water_harvesting_stats.annual_harvest) * 100}%, #f5f5f5 ${(monthlyHarvest / apiData.rainfallData.water_harvesting_stats.annual_harvest) * 100}%)`,
                        borderRadius: '4px'
                      }}>
                        <span style={{ fontWeight: 'bold' }}>{month}</span>
                        <span style={{ color: '#4caf50', fontWeight: 'bold' }}>{Math.round(monthlyHarvest).toLocaleString()} L</span>
                      </div>
                    );
                  })}
                </div>

                {/* Key Harvest Metrics */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                  <div style={{ textAlign: 'center', padding: '10px', background: '#e8f5e8', borderRadius: '5px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                      {apiData.rainfallData.water_harvesting_stats.annual_harvest.toLocaleString()} L
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>Annual Harvest</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', background: '#e8f5e8', borderRadius: '5px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                      {Math.round(apiData.rainfallData.water_harvesting_stats.daily_average).toLocaleString()} L
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>Daily Average</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', background: '#e8f5e8', borderRadius: '5px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                      {apiData.rainfallData.water_harvesting_stats.per_sqm_harvest.toLocaleString()} L/m²
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>Per sq.m Harvest</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '10px', background: '#e8f5e8', borderRadius: '5px' }}>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                      {apiData.rainfallData.water_harvesting_stats.runoff_coefficient.toFixed(3)}
                    </div>
                    <div style={{ fontSize: '0.9rem', color: '#666' }}>Runoff Coefficient</div>
                  </div>
                </div>

                {/* System Efficiency Display */}
                <div style={{ marginTop: '15px', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span><strong>System Efficiency:</strong></span>
                    <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>
                      {(apiData.rainfallData.water_harvesting_stats.system_efficiency * 100).toFixed(0)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Soil & Groundwater Analysis */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
              {/* Soil Analysis */}
              <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>🌱 Soil Analysis</h3>
                <div style={{ background: '#e3f2fd', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>
                  <strong>📡 Data Source:</strong> {apiData.rainfallData.soil_data.source}
                </div>
                
                <div style={{ display: 'grid', gap: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>Soil Type:</strong></span>
                    <span>{apiData.rainfallData.soil_data.type}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>Infiltration Rate:</strong></span>
                    <span>{apiData.rainfallData.soil_data.infiltration_rate} mm/hr</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>Suitability Score:</strong></span>
                    <span style={{ color: apiData.rainfallData.soil_data.suitability >= 7 ? '#4caf50' : apiData.rainfallData.soil_data.suitability >= 4 ? '#ff9800' : '#f44336' }}>
                      {apiData.rainfallData.soil_data.suitability}/10
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>pH Level:</strong></span>
                    <span>{apiData.rainfallData.soil_data.ph}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>Organic Carbon:</strong></span>
                    <span>{apiData.rainfallData.soil_data.organic_carbon}%</span>
                  </div>
                </div>
              </div>

              {/* Groundwater Analysis */}
              <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>💧 Groundwater Analysis</h3>
                <div style={{ background: '#e3f2fd', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>
                  <strong>📡 Data Source:</strong> {apiData.rainfallData.groundwater_data.source}
                </div>
                
                <div style={{ display: 'grid', gap: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>Water Table Depth:</strong></span>
                    <span>{apiData.rainfallData.groundwater_data.depth.toFixed(1)} meters</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>Water Quality:</strong></span>
                    <span>{apiData.rainfallData.groundwater_data.quality}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>Recharge Rate:</strong></span>
                    <span>{apiData.rainfallData.groundwater_data.recharge_rate.toFixed(2)} mm/day</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                    <span><strong>Aquifer Type:</strong></span>
                    <span>{apiData.rainfallData.groundwater_data.aquifer_type}</span>
                  </div>
                </div>

                {/* Water Table Assessment */}
                <div style={{ marginTop: '15px', padding: '10px', borderRadius: '5px', 
                  background: apiData.rainfallData.groundwater_data.depth < 8 ? '#e8f5e8' : 
                             apiData.rainfallData.groundwater_data.depth < 20 ? '#fff3e0' : '#ffebee' }}>
                  {apiData.rainfallData.groundwater_data.depth < 8 ? (
                    <div style={{ color: '#2e7d32' }}>✅ Shallow water table - Excellent for recharge</div>
                  ) : apiData.rainfallData.groundwater_data.depth < 20 ? (
                    <div style={{ color: '#f57c00' }}>⚠️ Moderate depth - Good for recharge</div>
                  ) : (
                    <div style={{ color: '#d32f2f' }}>❌ Deep water table - Requires careful design</div>
                  )}
                </div>
              </div>
            </div>

            {/* Feasibility Score */}
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <div style={{
                background: apiData.rainfallData.feasibility_score >= 70 ? 'linear-gradient(135deg, #4caf50, #2e7d32)' :
                           apiData.rainfallData.feasibility_score >= 50 ? 'linear-gradient(135deg, #ff9800, #f57c00)' :
                           'linear-gradient(135deg, #f44336, #d32f2f)',
                color: 'white',
                padding: '30px',
                borderRadius: '15px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
              }}>
                <h2 style={{ margin: '0 0 10px 0', fontSize: '2.5rem' }}>
                  Feasibility Score: {apiData.rainfallData.feasibility_score.toFixed(1)}/100
                </h2>
                <h3 style={{ margin: '0', fontSize: '1.5rem', opacity: 0.9 }}>
                  {apiData.rainfallData.feasibility_score >= 70 ? 'Highly Recommended' :
                   apiData.rainfallData.feasibility_score >= 50 ? 'Recommended' : 'Requires Evaluation'}
                </h3>
              </div>
            </div>

            {/* Close Button */}
            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <button 
                onClick={() => {
                  setShowRainfallAnalysis(false);
                  // Scroll back to top
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                style={{
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '10px 30px',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#5a6268'}
                onMouseOut={(e) => e.target.style.background = '#6c757d'}
              >
                Close Analysis
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Cost analysis section moved to separate page */}
      {false && (
        <section 
          id="cost-analysis-section"
          className="cost-analysis" 
          style={{
            background: '#f8f9fa',
            padding: '60px 0',
            marginTop: '40px'
          }}
        >
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: '40px', color: '#2c5aa0' }}>
              💰 Comprehensive Cost Analysis & Financial Projections
            </h2>
            
            {/* Key Financial Metrics */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '20px', 
              marginBottom: '40px' 
            }}>
              <div style={{ 
                background: 'white', 
                padding: '20px', 
                borderRadius: '10px', 
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <h4 style={{ color: '#2c5aa0', marginBottom: '10px' }}>Investment</h4>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e74c3c' }}>
                  ₹{apiData.costAnalysis.cost_breakdown.total_cost.toLocaleString()}
                </div>
              </div>
              
              <div style={{ 
                background: 'white', 
                padding: '20px', 
                borderRadius: '10px', 
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <h4 style={{ color: '#2c5aa0', marginBottom: '10px' }}>Annual Harvest</h4>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#27ae60' }}>
                  {apiData.costAnalysis.annual_harvest.toLocaleString()} L
                </div>
              </div>
              
              <div style={{ 
                background: 'white', 
                padding: '20px', 
                borderRadius: '10px', 
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <h4 style={{ color: '#2c5aa0', marginBottom: '10px' }}>Annual Savings</h4>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#27ae60' }}>
                  ₹{apiData.costAnalysis.financial_projection.annual_water_savings.toLocaleString()}
                </div>
              </div>
              
              <div style={{ 
                background: 'white', 
                padding: '20px', 
                borderRadius: '10px', 
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <h4 style={{ color: '#2c5aa0', marginBottom: '10px' }}>Net Annual Benefit</h4>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#27ae60' }}>
                  ₹{apiData.costAnalysis.financial_projection.net_annual_benefit.toLocaleString()}
                </div>
              </div>
              
              <div style={{ 
                background: 'white', 
                padding: '20px', 
                borderRadius: '10px', 
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <h4 style={{ color: '#2c5aa0', marginBottom: '10px' }}>Annual ROI</h4>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f39c12' }}>
                  {apiData.costAnalysis.roi_percentage.toFixed(1)}%
                </div>
              </div>
              
              <div style={{ 
                background: 'white', 
                padding: '20px', 
                borderRadius: '10px', 
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                textAlign: 'center'
              }}>
                <h4 style={{ color: '#2c5aa0', marginBottom: '10px' }}>Payback Period</h4>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#9b59b6' }}>
                  {apiData.costAnalysis.financial_projection.payback_period ? 
                    apiData.costAnalysis.financial_projection.payback_period.toFixed(1) + ' years' : 'N/A'}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
              {/* Detailed Cost Breakdown */}
              <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>🧾 Itemized Costs</h3>
                
                {/* Cost Categories */}
                {(() => {
                  const costCategories = {
                    "Collection System": ["gutters_downpipes", "first_flush_diverter", "leaf_screen", "collection_tank"],
                    "Treatment System": ["sand_filter", "activated_carbon_filter", "uv_sterilizer"],
                    "Recharge System": ["excavation", "gravel_sand", "pvc_pipes", "recharge_structure"],
                    "Installation": ["labor", "electrical_work", "testing_commissioning", "permit_fees"]
                  };
                  
                  const itemNames = {
                    "gutters_downpipes": "Gutters & Downpipes",
                    "first_flush_diverter": "First Flush Diverter",
                    "leaf_screen": "Leaf Screens",
                    "collection_tank": "Storage Tank",
                    "sand_filter": "Sand Filter",
                    "activated_carbon_filter": "Carbon Filter",
                    "uv_sterilizer": "UV Sterilizer",
                    "excavation": "Excavation Work",
                    "gravel_sand": "Filter Media",
                    "pvc_pipes": "Piping System",
                    "recharge_structure": "Recharge Structure",
                    "labor": "Labor Charges",
                    "electrical_work": "Electrical Work",
                    "testing_commissioning": "Testing & Setup",
                    "permit_fees": "Permits & Approvals"
                  };
                  
                  return Object.entries(costCategories).map(([category, items]) => (
                    <div key={category} style={{ marginBottom: '20px' }}>
                      <h4 style={{ color: '#34495e', marginBottom: '10px', fontSize: '1.1rem' }}>{category}</h4>
                      {items.map(item => {
                        const cost = apiData.costAnalysis.cost_breakdown.itemwise_costs[item];
                        if (cost) {
                          return (
                            <div key={item} style={{ 
                              display: 'flex', 
                              justifyContent: 'space-between', 
                              padding: '8px 12px',
                              background: '#f8f9fa',
                              borderRadius: '5px',
                              marginBottom: '5px'
                            }}>
                              <span>{itemNames[item] || item.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
                              <span style={{ fontWeight: 'bold', color: '#2c5aa0' }}>₹{cost.toLocaleString()}</span>
                            </div>
                          );
                        }
                        return null;
                      })}
                    </div>
                  ));
                })()}
                
                {/* Totals */}
                <div style={{ 
                  borderTop: '2px solid #2c5aa0', 
                  paddingTop: '15px', 
                  marginTop: '20px' 
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '10px 12px',
                    background: '#e3f2fd',
                    borderRadius: '5px',
                    marginBottom: '8px',
                    fontWeight: 'bold'
                  }}>
                    <span>Subtotal</span>
                    <span>₹{apiData.costAnalysis.cost_breakdown.subtotal.toLocaleString()}</span>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '10px 12px',
                    background: '#fff3e0',
                    borderRadius: '5px',
                    marginBottom: '8px',
                    fontWeight: 'bold'
                  }}>
                    <span>Contingency (10%)</span>
                    <span>₹{apiData.costAnalysis.cost_breakdown.contingency.toLocaleString()}</span>
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '15px 12px',
                    background: '#e8f5e8',
                    borderRadius: '5px',
                    fontWeight: 'bold',
                    fontSize: '1.1rem',
                    color: '#2e7d32'
                  }}>
                    <span>Total Cost</span>
                    <span>₹{apiData.costAnalysis.cost_breakdown.total_cost.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Cost Distribution & Analysis */}
              <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>📊 Cost Analysis</h3>
                
                {/* Key Cost Metrics */}
                <div style={{ marginBottom: '25px' }}>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1fr 1fr', 
                    gap: '15px' 
                  }}>
                    <div style={{ 
                      textAlign: 'center', 
                      padding: '15px', 
                      background: '#e3f2fd', 
                      borderRadius: '8px' 
                    }}>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#1976d2' }}>
                        ₹{apiData.costAnalysis.cost_breakdown.cost_per_sqm.toLocaleString()}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>Cost per sq.m</div>
                    </div>
                    <div style={{ 
                      textAlign: 'center', 
                      padding: '15px', 
                      background: '#e8f5e8', 
                      borderRadius: '8px' 
                    }}>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                        ₹{(apiData.costAnalysis.cost_breakdown.total_cost / (userInput.roofArea * 50)).toFixed(1)}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#666' }}>Cost per Liter Capacity</div>
                    </div>
                  </div>
                </div>

                {/* Cost Distribution Chart */}
                <div style={{ marginBottom: '25px' }}>
                  <h4 style={{ color: '#34495e', marginBottom: '15px' }}>Cost Distribution by System</h4>
                  {(() => {
                    const costCategories = {
                      "Collection System": ["gutters_downpipes", "first_flush_diverter", "leaf_screen", "collection_tank"],
                      "Treatment System": ["sand_filter", "activated_carbon_filter", "uv_sterilizer"],
                      "Recharge System": ["excavation", "gravel_sand", "pvc_pipes", "recharge_structure"],
                      "Installation": ["labor", "electrical_work", "testing_commissioning", "permit_fees"]
                    };
                    
                    const categoryTotals = {};
                    Object.entries(costCategories).forEach(([category, items]) => {
                      categoryTotals[category] = items.reduce((total, item) => {
                        return total + (apiData.costAnalysis.cost_breakdown.itemwise_costs[item] || 0);
                      }, 0);
                    });
                    
                    const totalCost = Object.values(categoryTotals).reduce((sum, cost) => sum + cost, 0);
                    
                    return Object.entries(categoryTotals).map(([category, cost]) => {
                      const percentage = (cost / totalCost) * 100;
                      return (
                        <div key={category} style={{ marginBottom: '10px' }}>
                          <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            marginBottom: '5px' 
                          }}>
                            <span style={{ fontSize: '0.9rem' }}>{category}</span>
                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>
                              {percentage.toFixed(1)}%
                            </span>
                          </div>
                          <div style={{ 
                            width: '100%', 
                            height: '8px', 
                            background: '#e0e0e0', 
                            borderRadius: '4px',
                            overflow: 'hidden'
                          }}>
                            <div style={{ 
                              width: `${percentage}%`, 
                              height: '100%', 
                              background: `hsl(${Math.random() * 360}, 70%, 50%)`,
                              transition: 'width 0.3s ease'
                            }}></div>
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>

                {/* Investment Quality Assessment */}
                <div style={{ 
                  padding: '15px', 
                  background: apiData.costAnalysis.roi_percentage > 15 ? '#e8f5e8' : 
                             apiData.costAnalysis.roi_percentage > 8 ? '#fff3e0' : '#f3e5f5',
                  borderRadius: '8px',
                  borderLeft: `4px solid ${apiData.costAnalysis.roi_percentage > 15 ? '#4caf50' : 
                                 apiData.costAnalysis.roi_percentage > 8 ? '#ff9800' : '#9c27b0'}`
                }}>
                  <h4 style={{ 
                    margin: '0 0 10px 0', 
                    color: apiData.costAnalysis.roi_percentage > 15 ? '#2e7d32' : 
                           apiData.costAnalysis.roi_percentage > 8 ? '#f57c00' : '#7b1fa2'
                  }}>
                    💰 Investment Quality
                  </h4>
                  <p style={{ margin: '0', fontSize: '0.95rem' }}>
                    {apiData.costAnalysis.roi_percentage > 15 ? 
                      `🌟 Excellent Investment: ${apiData.costAnalysis.roi_percentage.toFixed(1)}% annual return` :
                      apiData.costAnalysis.roi_percentage > 8 ? 
                      `⚡ Good Investment: ${apiData.costAnalysis.roi_percentage.toFixed(1)}% annual return` :
                      `💡 Moderate Investment: ${apiData.costAnalysis.roi_percentage.toFixed(1)}% annual return`
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* 20-Year Financial Projection */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '40px' }}>
              <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>📈 20-Year Financial Projection</h3>
              
              {/* Financial Projection Chart */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ color: '#34495e', marginBottom: '15px' }}>Cumulative Cash Flow Analysis</h4>
                <div style={{ 
                  height: '200px', 
                  background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)',
                  borderRadius: '8px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  {(() => {
                    const years = apiData.costAnalysis.financial_projection.years;
                    const cumulativeBenefits = apiData.costAnalysis.financial_projection.cumulative_benefits;
                    const initialInvestment = apiData.costAnalysis.cost_breakdown.total_cost;
                    
                    return (
                      <div style={{ width: '100%', height: '100%' }}>
                        {/* Break-even line */}
                        <div style={{
                          position: 'absolute',
                          top: '50%',
                          left: '0',
                          right: '0',
                          height: '2px',
                          background: '#e74c3c',
                          borderStyle: 'dashed'
                        }}></div>
                        <div style={{
                          position: 'absolute',
                          top: '45%',
                          left: '10px',
                          background: '#e74c3c',
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.8rem'
                        }}>
                          Break-even: ₹{initialInvestment.toLocaleString()}
                        </div>
                        
                        {/* Cumulative benefits line */}
                        <div style={{
                          position: 'absolute',
                          bottom: '20px',
                          left: '20px',
                          right: '20px',
                          height: '60%',
                          background: 'linear-gradient(90deg, #27ae60 0%, #2ecc71 100%)',
                          borderRadius: '4px',
                          opacity: 0.8
                        }}></div>
                        
                        {/* Payback period marker */}
                        {apiData.costAnalysis.financial_projection.payback_period && (
                          <div style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            background: '#f39c12',
                            color: 'white',
                            padding: '5px 10px',
                            borderRadius: '4px',
                            fontSize: '0.9rem',
                            fontWeight: 'bold'
                          }}>
                            Payback: {apiData.costAnalysis.financial_projection.payback_period.toFixed(1)} years
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Investment Comparison */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '15px' 
              }}>
                <div style={{ 
                  padding: '15px', 
                  background: '#e8f5e8', 
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#2e7d32' }}>Rainwater Harvesting</h4>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                    {apiData.costAnalysis.roi_percentage.toFixed(1)}%
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#666' }}>Annual Return</div>
                </div>
                <div style={{ 
                  padding: '15px', 
                  background: '#e3f2fd', 
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>Fixed Deposit</h4>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#1976d2' }}>6.5%</div>
                  <div style={{ fontSize: '0.8rem', color: '#666' }}>Annual Return</div>
                </div>
                <div style={{ 
                  padding: '15px', 
                  background: '#f3e5f5', 
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <h4 style={{ margin: '0 0 10px 0', color: '#7b1fa2' }}>Savings Account</h4>
                  <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#7b1fa2' }}>3.5%</div>
                  <div style={{ fontSize: '0.8rem', color: '#666' }}>Annual Return</div>
                </div>
              </div>
            </div>

            {/* Close Button */}
            <div style={{ textAlign: 'center', marginTop: '30px' }}>
              <button 
                onClick={() => {
                  setShowCostAnalysis(false);
                  // Scroll back to top
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                style={{
                  background: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '10px 30px',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => e.target.style.background = '#5a6268'}
                onMouseOut={(e) => e.target.style.background = '#6c757d'}
              >
                Close Analysis
              </button>
            </div>
          </div>
        </section>
      )}

      {/* About Preview Section */}
      <section className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Our Mission</h2>
              <p>
                We are dedicated to promoting sustainable water management practices 
                across India through education, technology, and community engagement. 
                Our platform provides comprehensive resources for implementing 
                rainwater harvesting and artificial recharge systems.
              </p>
              <p>
                From simple rooftop collection systems to advanced groundwater 
                recharge techniques, we guide individuals and communities in 
                adopting water conservation practices that benefit both the 
                environment and their water security.
              </p>
              <Link to="/about" className="btn btn-primary">
                Learn More About Us
              </Link>
            </div>
            <div className="about-image">
              <div>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🌧️</div>
                <div>Rainwater Collection & Recharge</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta" style={{ 
        background: 'linear-gradient(135deg, #2c5aa0, #1e3f73)', 
        color: 'white', 
        padding: '80px 0', 
        textAlign: 'center' 
      }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Ready to Start Your Water Conservation Journey?
          </h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
            Join thousands of individuals and communities already making a difference.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/signup" className="btn" style={{ 
              background: 'white', 
              color: '#2c5aa0',
              padding: '15px 30px',
              fontSize: '1.1rem'
            }}>
              Get Started Today
            </Link>
            <Link to="/about" className="btn" style={{ 
              background: 'transparent', 
              color: 'white',
              border: '2px solid white',
              padding: '15px 30px',
              fontSize: '1.1rem'
            }}>
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
