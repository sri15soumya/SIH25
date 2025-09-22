import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const RainfallAnalysis = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE_URL = 'http://localhost:8000/api/v1';

  useEffect(() => {
    const fetchRainfallData = async () => {
      try {
        setLoading(true);
        const userInput = location.state?.userInput;
        
        if (!userInput) {
          setError('No input data provided');
          return;
        }

        const data = {
          location: {
            address: userInput.address,
            state_name: userInput.state
          },
          system_config: {
            roof_area: userInput.roofArea,
            roof_type: userInput.roofType,
            water_rate: userInput.waterRate || 0.05,
            maintenance_rate: userInput.maintenanceRate || 0.02,
            system_efficiency: userInput.systemEfficiency || 0.85
          }
        };

        const response = await fetch(`${API_BASE_URL}/rainfall-groundwater-stats`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data)
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setApiData(result);
      } catch (error) {
        console.error('Error fetching rainfall data:', error);
        setError('Error fetching rainfall data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchRainfallData();
  }, [location.state]);

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '20px' }}>🌧️</div>
          <h2 style={{ color: '#2c5aa0', marginBottom: '10px' }}>Analyzing Your Location</h2>
          <p style={{ color: '#666' }}>Fetching rainfall and groundwater data...</p>
          <div style={{ 
            width: '50px', 
            height: '50px', 
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #2c5aa0',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '20px auto'
          }}></div>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '15px',
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
          maxWidth: '500px'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '20px' }}>❌</div>
          <h2 style={{ color: '#e74c3c', marginBottom: '20px' }}>Error</h2>
          <p style={{ color: '#666', marginBottom: '30px' }}>{error}</p>
          <button 
            onClick={() => navigate('/')}
            style={{
              background: '#2c5aa0',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #2c5aa0 0%, #1e3f73 100%)',
        color: 'white',
        padding: '20px 0',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ margin: '0', fontSize: '2.5rem' }}>🌧️ Rainfall & Groundwater Analysis</h1>
          <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>Comprehensive water harvesting potential assessment</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 0' }}>
        {/* Data Source Information */}
        <div style={{
          background: '#e3f2fd',
          padding: '15px',
          borderRadius: '8px',
          borderLeft: '4px solid #2196F3',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          <strong>📡 Data Source:</strong> {apiData.rainfall_data.source}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' }}>
          {/* Monthly Rainfall Pattern */}
          <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>📊 Monthly Rainfall Pattern</h3>
            
            {/* Rainfall Chart */}
            <div style={{ marginBottom: '20px' }}>
              {Object.entries(apiData.rainfall_data.monthly).map(([month, rainfall]) => (
                <div key={month} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  marginBottom: '8px',
                  padding: '8px',
                  background: `linear-gradient(90deg, #e3f2fd 0%, #e3f2fd ${(rainfall / Math.max(...Object.values(apiData.rainfall_data.monthly))) * 100}%, #f5f5f5 ${(rainfall / Math.max(...Object.values(apiData.rainfall_data.monthly))) * 100}%)`,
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
                  {apiData.rainfall_data.annual.toLocaleString()} mm
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Annual Rainfall</div>
              </div>
              <div style={{ textAlign: 'center', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                  {Object.keys(apiData.rainfall_data.monthly).reduce((a, b) => 
                    apiData.rainfall_data.monthly[a] > apiData.rainfall_data.monthly[b] ? a : b
                  )}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Wettest Month</div>
              </div>
              <div style={{ textAlign: 'center', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                  {apiData.rainfall_data.rainy_days} days
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Rainy Days/Year</div>
              </div>
              <div style={{ textAlign: 'center', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                  {(apiData.rainfall_data.annual / apiData.rainfall_data.rainy_days).toFixed(1)} mm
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
              {Object.entries(apiData.rainfall_data.monthly).map(([month, rainfall]) => {
                const monthlyHarvest = apiData.water_harvesting_stats.annual_harvest * (rainfall / apiData.rainfall_data.annual);
                return (
                  <div key={month} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '8px',
                    padding: '8px',
                    background: `linear-gradient(90deg, #e8f5e8 0%, #e8f5e8 ${(monthlyHarvest / apiData.water_harvesting_stats.annual_harvest) * 100}%, #f5f5f5 ${(monthlyHarvest / apiData.water_harvesting_stats.annual_harvest) * 100}%)`,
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
                  {apiData.water_harvesting_stats.annual_harvest.toLocaleString()} L
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Annual Harvest</div>
              </div>
              <div style={{ textAlign: 'center', padding: '10px', background: '#e8f5e8', borderRadius: '5px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                  {Math.round(apiData.water_harvesting_stats.daily_average).toLocaleString()} L
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Daily Average</div>
              </div>
              <div style={{ textAlign: 'center', padding: '10px', background: '#e8f5e8', borderRadius: '5px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                  {apiData.water_harvesting_stats.per_sqm_harvest.toLocaleString()} L/m²
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Per sq.m Harvest</div>
              </div>
              <div style={{ textAlign: 'center', padding: '10px', background: '#e8f5e8', borderRadius: '5px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32' }}>
                  {apiData.water_harvesting_stats.runoff_coefficient.toFixed(3)}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>Runoff Coefficient</div>
              </div>
            </div>

            {/* System Efficiency Display */}
            <div style={{ marginTop: '15px', padding: '10px', background: '#f0f8f0', borderRadius: '5px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span><strong>System Efficiency:</strong></span>
                <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>
                  {(apiData.water_harvesting_stats.system_efficiency * 100).toFixed(0)}%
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
              <strong>📡 Data Source:</strong> {apiData.soil_data.source}
            </div>
            
            <div style={{ display: 'grid', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>Soil Type:</strong></span>
                <span>{apiData.soil_data.type}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>Infiltration Rate:</strong></span>
                <span>{apiData.soil_data.infiltration_rate} mm/hr</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>Suitability Score:</strong></span>
                <span style={{ color: apiData.soil_data.suitability >= 7 ? '#4caf50' : apiData.soil_data.suitability >= 4 ? '#ff9800' : '#f44336' }}>
                  {apiData.soil_data.suitability}/10
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>pH Level:</strong></span>
                <span>{apiData.soil_data.ph}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>Organic Carbon:</strong></span>
                <span>{apiData.soil_data.organic_carbon}%</span>
              </div>
            </div>
          </div>

          {/* Groundwater Analysis */}
          <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#2c5aa0', marginBottom: '20px' }}>💧 Groundwater Analysis</h3>
            <div style={{ background: '#e3f2fd', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>
              <strong>📡 Data Source:</strong> {apiData.groundwater_data.source}
            </div>
            
            <div style={{ display: 'grid', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>Water Table Depth:</strong></span>
                <span>{apiData.groundwater_data.depth.toFixed(1)} meters</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>Water Quality:</strong></span>
                <span>{apiData.groundwater_data.quality}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>Recharge Rate:</strong></span>
                <span>{apiData.groundwater_data.recharge_rate.toFixed(2)} mm/day</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
                <span><strong>Aquifer Type:</strong></span>
                <span>{apiData.groundwater_data.aquifer_type}</span>
              </div>
            </div>

            {/* Water Table Assessment */}
            <div style={{ marginTop: '15px', padding: '10px', borderRadius: '5px', 
              background: apiData.groundwater_data.depth < 8 ? '#e8f5e8' : 
                         apiData.groundwater_data.depth < 20 ? '#fff3e0' : '#ffebee' }}>
              {apiData.groundwater_data.depth < 8 ? (
                <div style={{ color: '#2e7d32' }}>✅ Shallow water table - Excellent for recharge</div>
              ) : apiData.groundwater_data.depth < 20 ? (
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
            background: apiData.feasibility_score >= 70 ? 'linear-gradient(135deg, #4caf50, #2e7d32)' :
                       apiData.feasibility_score >= 50 ? 'linear-gradient(135deg, #ff9800, #f57c00)' :
                       'linear-gradient(135deg, #f44336, #d32f2f)',
            color: 'white',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
          }}>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '2.5rem' }}>
              Feasibility Score: {apiData.feasibility_score.toFixed(1)}/100
            </h2>
            <h3 style={{ margin: '0', fontSize: '1.5rem', opacity: 0.9 }}>
              {apiData.feasibility_score >= 70 ? 'Highly Recommended' :
               apiData.feasibility_score >= 50 ? 'Recommended' : 'Requires Evaluation'}
            </h3>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button 
            onClick={() => navigate('/')}
            style={{
              background: '#2c5aa0',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem',
              marginRight: '15px',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.background = '#1e3f73'}
            onMouseOut={(e) => e.target.style.background = '#2c5aa0'}
          >
            Back to Home
          </button>
          <button 
            onClick={() => navigate('/cost-analysis', { state: { userInput: location.state?.userInput } })}
            style={{
              background: '#27ae60',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.background = '#219a52'}
            onMouseOut={(e) => e.target.style.background = '#27ae60'}
          >
            View Cost Analysis
          </button>
        </div>
      </div>
    </div>
  );
};

export default RainfallAnalysis;
