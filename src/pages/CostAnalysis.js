import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Visualizer3D from '../components/Visualizer3D';

const CostAnalysis = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [apiData, setApiData] = useState(null);
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [show3DModel, setShow3DModel] = useState(false);

  const API_BASE_URL = 'http://localhost:8000/api/v1';

  useEffect(() => {
    const fetchData = async () => {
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

        const [costRes, statsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/cost-analysis`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          }),
          fetch(`${API_BASE_URL}/rainfall-groundwater-stats`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          })
        ]);

        if (!costRes.ok) {
          throw new Error(`HTTP error! status: ${costRes.status}`);
        }
        if (!statsRes.ok) {
          throw new Error(`HTTP error! status: ${statsRes.status}`);
        }

        const result = await costRes.json();
        const stats = await statsRes.json();
        setApiData(result);
        setStatsData(stats);
      } catch (error) {
        console.error('Error fetching cost analysis:', error);
        setError('Error fetching cost analysis. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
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
          <div style={{ fontSize: '2rem', marginBottom: '20px' }}>💰</div>
          <h2 style={{ color: '#2c5aa0', marginBottom: '10px' }}>Calculating Costs</h2>
          <p style={{ color: '#666' }}>Analyzing financial projections and cost breakdown...</p>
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
          <h1 style={{ margin: '0', fontSize: '2.5rem' }}>💰 Cost Analysis & Financial Projections</h1>
          <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>Comprehensive financial assessment and investment analysis</p>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 0' }}>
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
              ₹{apiData.cost_breakdown.total_cost.toLocaleString()}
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
              {apiData.annual_harvest.toLocaleString()} L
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
              ₹{apiData.financial_projection.annual_water_savings.toLocaleString()}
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
              ₹{apiData.financial_projection.net_annual_benefit.toLocaleString()}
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
              {apiData.roi_percentage.toFixed(1)}%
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
              {apiData.financial_projection.payback_period ? 
                apiData.financial_projection.payback_period.toFixed(1) + ' years' : 'N/A'}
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
                    const cost = apiData.cost_breakdown.itemwise_costs[item];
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
                <span>₹{apiData.cost_breakdown.subtotal.toLocaleString()}</span>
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
                <span>₹{apiData.cost_breakdown.contingency.toLocaleString()}</span>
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
                <span>₹{apiData.cost_breakdown.total_cost.toLocaleString()}</span>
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
                    ₹{apiData.cost_breakdown.cost_per_sqm.toLocaleString()}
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
                    ₹{(apiData.cost_breakdown.total_cost / (location.state?.userInput?.roofArea * 50 || 5000)).toFixed(1)}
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
                    return total + (apiData.cost_breakdown.itemwise_costs[item] || 0);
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
              background: apiData.roi_percentage > 15 ? '#e8f5e8' : 
                         apiData.roi_percentage > 8 ? '#fff3e0' : '#f3e5f5',
              borderRadius: '8px',
              borderLeft: `4px solid ${apiData.roi_percentage > 15 ? '#4caf50' : 
                                 apiData.roi_percentage > 8 ? '#ff9800' : '#9c27b0'}`
            }}>
              <h4 style={{ 
                margin: '0 0 10px 0', 
                color: apiData.roi_percentage > 15 ? '#2e7d32' : 
                       apiData.roi_percentage > 8 ? '#f57c00' : '#7b1fa2'
              }}>
                💰 Investment Quality
              </h4>
              <p style={{ margin: '0', fontSize: '0.95rem' }}>
                {apiData.roi_percentage > 15 ? 
                  `🌟 Excellent Investment: ${apiData.roi_percentage.toFixed(1)}% annual return` :
                  apiData.roi_percentage > 8 ? 
                  `⚡ Good Investment: ${apiData.roi_percentage.toFixed(1)}% annual return` :
                  `💡 Moderate Investment: ${apiData.roi_percentage.toFixed(1)}% annual return`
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
                const years = apiData.financial_projection.years;
                const cumulativeBenefits = apiData.financial_projection.cumulative_benefits;
                const initialInvestment = apiData.cost_breakdown.total_cost;
                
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
                    {apiData.financial_projection.payback_period && (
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
                        Payback: {apiData.financial_projection.payback_period.toFixed(1)} years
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
                {apiData.roi_percentage.toFixed(1)}%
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

        {/* Action Buttons */}
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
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
            onClick={() => setShow3DModel(true)}
            style={{
              background: '#9b59b6',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem',
              marginRight: '15px',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.background = '#8e44ad'}
            onMouseOut={(e) => e.target.style.background = '#9b59b6'}
          >
            🏠 View 3D Model
          </button>
          <button 
            onClick={() => navigate('/rainfall-analysis', { state: { userInput: location.state?.userInput } })}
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
            View Rainfall Analysis
          </button>
        </div>
      </div>

      {/* 3D Model Modal */}
      {show3DModel && (
        <Visualizer3D 
          userInput={location.state?.userInput}
          analysisInputs={statsData ? {
            rainfall: statsData?.rainfall_data?.annual,
            runoffCoefficient: statsData?.water_harvesting_stats?.runoff_coefficient,
            roofArea: location.state?.userInput?.roofArea
          } : null}
          onClose={() => setShow3DModel(false)}
        />
      )}
    </div>
  );
};

export default CostAnalysis;
