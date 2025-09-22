import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const Visualizer3D = ({ userInput, analysisInputs, onClose }) => {
  const containerRef = useRef(null);
  const threeContainerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const houseGroupRef = useRef(null);
  const tankRef = useRef(null);
  const animationIdRef = useRef(null);

  const [roofArea, setRoofArea] = useState(Number(analysisInputs?.roofArea ?? userInput?.roofArea) || 100);
  const [rainfall, setRainfall] = useState(Number(analysisInputs?.rainfall) || 1000);
  const [runoffCoefficient, setRunoffCoefficient] = useState(Number(analysisInputs?.runoffCoefficient) || 0.9);

  const [results, setResults] = useState({
    harvestableVolume: 90,
    width: 5,
    depth: 5,
    height: 3.6
  });

  useEffect(() => {
    init();
    const t = setTimeout(() => {
      updateVisualization();
    }, 100);
    return () => {
      clearTimeout(t);
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const init = () => {
    if (!threeContainerRef.current) return;

    const width = threeContainerRef.current.clientWidth;
    const height = threeContainerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(14, 8, 14);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    rendererRef.current = renderer;
    threeContainerRef.current.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controlsRef.current = controls;

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(10, 20, 5);
    scene.add(dirLight);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshLambertMaterial({ color: 0x7cfc00 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    window.addEventListener('resize', onWindowResize);
    animate();
  };

  const createRainwaterSystem = (roofAreaVal, houseWidth, houseDepth, houseHeight) => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (houseGroupRef.current) scene.remove(houseGroupRef.current);
    const houseGroup = new THREE.Group();
    houseGroupRef.current = houseGroup;

    // House base
    const houseGeometry = new THREE.BoxGeometry(houseWidth, houseHeight, houseDepth);
    const houseMaterial = new THREE.MeshLambertMaterial({ color: 0xffeb3b });
    const houseMesh = new THREE.Mesh(houseGeometry, houseMaterial);
    houseMesh.position.y = houseHeight / 2;
    houseGroup.add(houseMesh);

    // Sloped roof (two halves)
    const roofLength = houseWidth * 1.05;
    const roofDepth = houseDepth * 1.05;
    const roofThickness = 0.6;
    const roofHeight = houseHeight / 3;

    const leftRoofGeometry = new THREE.BoxGeometry(roofLength, roofThickness, roofDepth / 2);
    const leftRoofMaterial = new THREE.MeshLambertMaterial({ color: 0x997950 });
    const leftRoofMesh = new THREE.Mesh(leftRoofGeometry, leftRoofMaterial);
    leftRoofMesh.position.y = houseHeight + roofHeight / 2;
    leftRoofMesh.position.z = -roofDepth / 4;
    leftRoofMesh.rotation.x = -Math.PI / 8;

    const rightRoofGeometry = new THREE.BoxGeometry(roofLength, roofThickness, roofDepth / 2);
    const rightRoofMaterial = new THREE.MeshLambertMaterial({ color: 0x997950 });
    const rightRoofMesh = new THREE.Mesh(rightRoofGeometry, rightRoofMaterial);
    rightRoofMesh.position.y = houseHeight + roofHeight / 2;
    rightRoofMesh.position.z = roofDepth / 4;
    rightRoofMesh.rotation.x = Math.PI / 8;

    houseGroup.add(leftRoofMesh);
    houseGroup.add(rightRoofMesh);

    // Gutters
    const gutterGeometry = new THREE.CylinderGeometry(0.2, 0.2, houseWidth, 16);
    const gutterMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
    const frontGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
    frontGutter.position.set(0, houseHeight + roofHeight / 2, -houseDepth / 2);
    frontGutter.rotation.z = Math.PI / 2;
    houseGroup.add(frontGutter);

    const backGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
    backGutter.position.set(0, houseHeight + roofHeight / 2, houseDepth / 2);
    backGutter.rotation.z = Math.PI / 2;
    houseGroup.add(backGutter);

    // Downpipe
    const pipeGeometry = new THREE.CylinderGeometry(0.13, 0.13, houseHeight, 12);
    const pipeMaterial = new THREE.MeshLambertMaterial({ color: 0x454545 });
    const downPipe = new THREE.Mesh(pipeGeometry, pipeMaterial);
    downPipe.position.set(houseWidth / 2, houseHeight / 2, -houseDepth / 2);
    houseGroup.add(downPipe);

    // Storage tank sized by volume (visual scaling)
    const tankVolume = roofAreaVal * houseHeight / 2;
    const tankRadius = Math.sqrt(tankVolume / (Math.PI * houseHeight));
    const tankHeight = houseHeight;
    if (tankRef.current) scene.remove(tankRef.current);
    const tankGeometry = new THREE.CylinderGeometry(tankRadius, tankRadius, tankHeight, 32);
    const tankMaterial = new THREE.MeshLambertMaterial({ color: 0xbcd4e6, transparent: true, opacity: 0.8 });
    const tank = new THREE.Mesh(tankGeometry, tankMaterial);
    tank.position.set(houseWidth * 0.75, tankHeight / 2, -houseDepth * 0.85);
    scene.add(tank);
    tankRef.current = tank;

    // Pipe from gutter to tank
    const pipeGroup = new THREE.Group();
    const gutterToTankGeometry = new THREE.CylinderGeometry(0.1, 0.1, houseWidth / 2, 12);
    const gutterToTank = new THREE.Mesh(gutterToTankGeometry, pipeMaterial);
    gutterToTank.position.set(houseWidth / 2, houseHeight + roofHeight / 2, -houseDepth / 2);
    gutterToTank.rotation.z = Math.PI / 2;
    pipeGroup.add(gutterToTank);
    houseGroup.add(pipeGroup);

    // Windows and door
    const windowGeometry = new THREE.BoxGeometry(houseWidth / 6, houseHeight / 4, 0.3);
    const windowMaterial = new THREE.MeshLambertMaterial({ color: 0xfafafa });
    const windowMesh1 = new THREE.Mesh(windowGeometry, windowMaterial);
    windowMesh1.position.set(-houseWidth / 4, houseHeight / 1.5, -houseDepth / 2.01);
    houseGroup.add(windowMesh1);
    const windowMesh2 = new THREE.Mesh(windowGeometry, windowMaterial);
    windowMesh2.position.set(houseWidth / 4, houseHeight / 1.5, -houseDepth / 2.01);
    houseGroup.add(windowMesh2);

    const doorGeometry = new THREE.BoxGeometry(houseWidth / 8, houseHeight / 2.2, 0.3);
    const doorMaterial = new THREE.MeshLambertMaterial({ color: 0x914225 });
    const doorMesh = new THREE.Mesh(doorGeometry, doorMaterial);
    doorMesh.position.set(houseWidth / 2.3, houseHeight / 3, houseDepth / 2 + 0.16);
    houseGroup.add(doorMesh);

    scene.add(houseGroup);
  };

  const calculateHarvestable = () => {
    const harvestableVolume = (rainfall * roofArea * runoffCoefficient) / 1000;
    return harvestableVolume;
  };

  const calculateBuildingDimensions = (volume, roofAreaVal) => {
    const width = Math.max(Math.sqrt(roofAreaVal), 6);
    const depth = Math.max(Math.sqrt(roofAreaVal * 0.75), 4);
    const height = Math.max(volume / (width * depth), 4);
    return { width, depth, height };
  };

  const updateVisualization = () => {
    const harvestableVolume = calculateHarvestable();
    const dims = calculateBuildingDimensions(harvestableVolume, roofArea);
    setResults({
      harvestableVolume,
      width: dims.width,
      depth: dims.depth,
      height: dims.height
    });
    createRainwaterSystem(roofArea, dims.width, dims.depth, dims.height);
  };

  const onWindowResize = () => {
    if (!threeContainerRef.current || !cameraRef.current || !rendererRef.current) return;
    const width = threeContainerRef.current.clientWidth;
    const height = threeContainerRef.current.clientHeight;
    cameraRef.current.aspect = width / height;
    cameraRef.current.updateProjectionMatrix();
    rendererRef.current.setSize(width, height);
  };

  const animate = () => {
    if (controlsRef.current) controlsRef.current.update();
    if (rendererRef.current && sceneRef.current && cameraRef.current) {
      rendererRef.current.render(sceneRef.current, cameraRef.current);
    }
    animationIdRef.current = requestAnimationFrame(animate);
  };

  const cleanup = () => {
    if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
    window.removeEventListener('resize', onWindowResize);
    if (rendererRef.current && threeContainerRef.current) {
      try { threeContainerRef.current.removeChild(rendererRef.current.domElement); } catch (e) {}
      rendererRef.current.dispose();
    }
  };

  return (
    <div ref={containerRef} style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 1000, overflow: 'auto', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.95)', padding: '12px 16px', borderRadius: '10px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
          <div>
            <h2 style={{ margin: 0, color: '#2c5aa0' }}>Rainwater Harvesting System Visualizer</h2>
            <div style={{ color: '#666', fontSize: '0.9rem' }}>Input roof details to calculate and visualize</div>
          </div>
          <button onClick={onClose} style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>✕ Close</button>
        </div>

        <div className="content" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
          <div className="input-panel" style={{ flex: 1, minWidth: '300px', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', borderRadius: '15px', padding: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label htmlFor="roofArea" style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: '#333' }}>Roof Area (m²)</label>
              <input id="roofArea" type="number" min="10" max="1000" step="10" value={roofArea} onChange={(e) => setRoofArea(Number(e.target.value))} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} readOnly={!!analysisInputs} />
            </div>

            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label htmlFor="rainfall" style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: '#333' }}>Average Rainfall (mm)</label>
              <input id="rainfall" type="number" min="100" max="5000" step="100" value={rainfall} onChange={(e) => setRainfall(Number(e.target.value))} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} readOnly={!!analysisInputs} />
            </div>

            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label htmlFor="runoffCoefficientInput" style={{ display: 'block', marginBottom: '6px', fontWeight: 600, color: '#333' }}>Runoff Coefficient (C)</label>
              <input id="runoffCoefficientInput" type="number" step="0.01" min="0" max="1" value={runoffCoefficient} onChange={(e) => setRunoffCoefficient(Number(e.target.value))} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }} readOnly={!!analysisInputs} />
            </div>

            <button onClick={updateVisualization} style={{ width: '100%', padding: '12px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>Calculate & Visualize</button>

            <div className="results" style={{ marginTop: '20px', padding: '16px', background: '#f8f9fa', borderRadius: '10px' }}>
              <h3 style={{ margin: 0, marginBottom: '10px', color: '#2c5aa0' }}>Calculation Results</h3>
              <div className="result-item" style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid #e5e7eb' }}>
                <div className="result-label" style={{ fontWeight: 600, color: '#333' }}>Harvestable Volume</div>
                <div className="result-value" style={{ fontSize: '1.1rem', color: '#27ae60' }}>{results.harvestableVolume.toFixed(1)} m³</div>
              </div>
              <div className="result-item" style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid #e5e7eb' }}>
                <div className="result-label" style={{ fontWeight: 600, color: '#333' }}>Tank Dimensions</div>
                <div className="result-value" style={{ fontSize: '1.1rem', color: '#27ae60' }}>{`${results.width.toFixed(1)}m × ${results.depth.toFixed(1)}m × ${results.height.toFixed(1)}m`}</div>
              </div>
              <div className="result-item">
                <div className="result-label" style={{ fontWeight: 600, color: '#333' }}>Roof Area</div>
                <div className="result-value" style={{ fontSize: '1.1rem', color: '#27ae60' }}>{roofArea} m²</div>
              </div>
            </div>
          </div>

          <div className="visualization" style={{ flex: 2, minWidth: '300px', height: '500px', background: 'rgba(0, 0, 0, 0.1)', borderRadius: '15px', overflow: 'hidden', position: 'relative', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}>
            <div ref={threeContainerRef} id="threejs-container" style={{ width: '100%', height: '100%' }} />
          </div>
        </div>

        <div className="instructions" style={{ marginTop: '20px', background: 'rgba(255,255,255,0.95)', padding: '16px', borderRadius: '10px', color: '#333' }}>
          <h3 style={{ marginTop: 0, color: '#2c5aa0' }}>How It Works</h3>
          <ul style={{ paddingLeft: '20px' }}>
            <li><strong>Harvestable Volume:</strong> Rainfall (mm) × Roof Area (m²) × C ÷ 1000</li>
            <li>3D model updates the tank and house size according to your inputs</li>
            <li>Adjust inputs to see how size changes with rainfall and area</li>
            <li>Use mouse to rotate, zoom, and pan the 3D model</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Visualizer3D;
