import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const RainwaterHarvesting3D = ({ userInput, onClose }) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const systemGroupRef = useRef(null);
  const animationIdRef = useRef(null);
  
  // Camera controls
  const [cameraControls, setCameraControls] = useState({
    distance: 50,
    theta: Math.PI / 4,
    phi: Math.PI / 3,
    target: new THREE.Vector3(0, 5, 0)
  });
  
  // Mouse controls
  const [mouseState, setMouseState] = useState({
    isDown: false,
    button: 0,
    x: 0,
    y: 0
  });

  // System dimensions from user input
  const [dimensions, setDimensions] = useState({
    roofLength: userInput?.roofArea ? Math.sqrt(userInput.roofArea) * 1.2 : 20,
    roofWidth: userInput?.roofArea ? Math.sqrt(userInput.roofArea) * 0.8 : 15,
    tankHeight: 3
  });

  useEffect(() => {
    init();
    return () => {
      cleanup();
    };
  }, []);

  useEffect(() => {
    if (sceneRef.current && systemGroupRef.current) {
      generateSystem();
    }
  }, [dimensions]);

  const init = () => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    updateCameraPosition(camera);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Enhanced lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
    directionalLight.position.set(50, 50, 25);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 4096;
    directionalLight.shadow.mapSize.height = 4096;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 200;
    directionalLight.shadow.camera.left = -50;
    directionalLight.shadow.camera.right = 50;
    directionalLight.shadow.camera.top = 50;
    directionalLight.shadow.camera.bottom = -50;
    scene.add(directionalLight);

    const fillLight = new THREE.DirectionalLight(0x87CEEB, 0.3);
    fillLight.position.set(-30, 20, -30);
    scene.add(fillLight);

    // Ground
    const groundGeometry = new THREE.PlaneGeometry(200, 200);
    const groundMaterial = new THREE.MeshLambertMaterial({ 
      color: 0x228B22,
      transparent: true,
      opacity: 0.9
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Grass patches
    createGrassPatches(scene);

    // Initialize system
    generateSystem();

    // Setup controls
    setupMouseControls(renderer.domElement);

    // Animation loop
    animate();
  };

  const createGrassPatches = (scene) => {
    const grassMaterial = new THREE.MeshLambertMaterial({ color: 0x32CD32 });
    
    for(let i = 0; i < 20; i++) {
      const patchGeometry = new THREE.CylinderGeometry(
        Math.random() * 2 + 1, 
        Math.random() * 2 + 1, 
        0.1, 
        8
      );
      const patch = new THREE.Mesh(patchGeometry, grassMaterial);
      patch.position.set(
        (Math.random() - 0.5) * 100,
        0.05,
        (Math.random() - 0.5) * 100
      );
      patch.receiveShadow = true;
      scene.add(patch);
    }
  };

  const updateCameraPosition = (camera) => {
    const { distance, theta, phi, target } = cameraControls;
    const x = distance * Math.sin(phi) * Math.cos(theta);
    const y = distance * Math.cos(phi);
    const z = distance * Math.sin(phi) * Math.sin(theta);
    
    camera.position.set(x, y, z);
    camera.lookAt(target);
  };

  const setupMouseControls = (canvas) => {
    const handleMouseDown = (event) => {
      setMouseState({
        isDown: true,
        button: event.button,
        x: (event.clientX / canvas.clientWidth) * 2 - 1,
        y: -((event.clientY / canvas.clientHeight) * 2 - 1)
      });
    };

    const handleMouseMove = (event) => {
      if (!mouseState.isDown) return;
      
      const deltaX = (event.clientX / canvas.clientWidth) * 2 - 1 - mouseState.x;
      const deltaY = -((event.clientY / canvas.clientHeight) * 2 - 1) - mouseState.y;
      
      if (mouseState.button === 0) { // Left mouse button - rotate
        setCameraControls(prev => ({
          ...prev,
          theta: prev.theta + deltaX * 2,
          phi: Math.max(0.1, Math.min(Math.PI - 0.1, prev.phi + deltaY * 2))
        }));
      } else if (mouseState.button === 2) { // Right mouse button - pan
        const panSpeed = cameraControls.distance * 0.001;
        setCameraControls(prev => ({
          ...prev,
          target: {
            x: prev.target.x - deltaX * panSpeed * 50,
            y: prev.target.y,
            z: prev.target.z + deltaY * panSpeed * 50
          }
        }));
      }
      
      setMouseState(prev => ({
        ...prev,
        x: (event.clientX / canvas.clientWidth) * 2 - 1,
        y: -((event.clientY / canvas.clientHeight) * 2 - 1)
      }));
    };

    const handleMouseUp = () => {
      setMouseState(prev => ({ ...prev, isDown: false }));
    };

    const handleWheel = (event) => {
      setCameraControls(prev => ({
        ...prev,
        distance: Math.max(10, Math.min(100, prev.distance + event.deltaY * 0.1))
      }));
      event.preventDefault();
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('wheel', handleWheel);
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('wheel', handleWheel);
    };
  };

  const generateSystem = () => {
    if (!sceneRef.current) return;

    // Remove existing system
    if (systemGroupRef.current) {
      sceneRef.current.remove(systemGroupRef.current);
    }

    const systemGroup = new THREE.Group();
    systemGroupRef.current = systemGroup;

    const { roofLength, roofWidth, tankHeight } = dimensions;

    // Create system components
    createRealisticBuilding(systemGroup, roofLength, roofWidth);
    createEnhancedRoofSystem(systemGroup, roofLength, roofWidth);
    createRealisticWaterTank(systemGroup, tankHeight, roofLength, roofWidth);
    createEnhancedPipeSystem(systemGroup, roofLength, roofWidth, tankHeight);
    createEnhancedRechargePit(systemGroup);
    createEnvironmentalElements(systemGroup, roofLength, roofWidth);

    sceneRef.current.add(systemGroup);
  };

  const createRealisticBuilding = (group, length, width) => {
    const buildingHeight = 12;
    
    // Main building
    const buildingGeometry = new THREE.BoxGeometry(length, buildingHeight, width);
    const buildingMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xB87333,
      shininess: 10,
      specular: 0x111111
    });
    const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
    building.position.y = buildingHeight / 2;
    building.castShadow = true;
    building.receiveShadow = true;
    group.add(building);
    
    // Windows
    createRealisticWindows(group, length, width, buildingHeight);
    
    // Roof
    const roofGeometry = new THREE.BoxGeometry(length + 1, 0.6, width + 1);
    const roofMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x8B4513,
      shininess: 30,
      specular: 0x222222
    });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.y = buildingHeight + 0.3;
    roof.castShadow = true;
    roof.receiveShadow = true;
    group.add(roof);
    
    // Chimney
    const chimneyGeometry = new THREE.BoxGeometry(1.5, 3, 1.5);
    const chimneyMaterial = new THREE.MeshPhongMaterial({ color: 0x696969 });
    const chimney = new THREE.Mesh(chimneyGeometry, chimneyMaterial);
    chimney.position.set(length/4, buildingHeight + 2.1, width/4);
    chimney.castShadow = true;
    group.add(chimney);
    
    // Door
    const doorGeometry = new THREE.BoxGeometry(1.5, 3, 0.2);
    const doorMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x4A4A4A,
      shininess: 20
    });
    const door = new THREE.Mesh(doorGeometry, doorMaterial);
    door.position.set(0, 1.5, width/2 + 0.1);
    group.add(door);
  };

  const createRealisticWindows = (group, length, width, height) => {
    const windowFrameMaterial = new THREE.MeshPhongMaterial({ 
      color: 0xFFFFFF,
      shininess: 50
    });
    const glassMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x4A90E2,
      transparent: true,
      opacity: 0.6,
      shininess: 100,
      specular: 0xFFFFFF
    });
    
    // Front and back windows
    for (let x = -length/2 + 4; x < length/2 - 2; x += 6) {
      for (let y = 3; y < height - 2; y += 5) {
        createWindowWithFrame(group, x, y, width/2 + 0.05, windowFrameMaterial, glassMaterial, true);
        createWindowWithFrame(group, x, y, -width/2 - 0.05, windowFrameMaterial, glassMaterial, true);
      }
    }
    
    // Side windows
    for (let z = -width/2 + 4; z < width/2 - 2; z += 6) {
      for (let y = 3; y < height - 2; y += 5) {
        createWindowWithFrame(group, -length/2 - 0.05, y, z, windowFrameMaterial, glassMaterial, false);
        createWindowWithFrame(group, length/2 + 0.05, y, z, windowFrameMaterial, glassMaterial, false);
      }
    }
  };

  const createWindowWithFrame = (group, x, y, z, frameMaterial, glassMaterial, isFront) => {
    const frameGeometry = isFront ? 
      new THREE.BoxGeometry(2.2, 2.8, 0.15) : 
      new THREE.BoxGeometry(0.15, 2.8, 2.2);
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.set(x, y, z);
    group.add(frame);
    
    const glassGeometry = isFront ? 
      new THREE.BoxGeometry(1.8, 2.4, 0.1) : 
      new THREE.BoxGeometry(0.1, 2.4, 1.8);
    const glass = new THREE.Mesh(glassGeometry, glassMaterial);
    glass.position.set(x, y, z);
    group.add(glass);
  };

  const createEnhancedRoofSystem = (group, length, width) => {
    const buildingHeight = 12;
    const gutterMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x708090,
      shininess: 60,
      specular: 0x444444
    });
    
    // Gutters
    const gutterGeometry = new THREE.CylinderGeometry(0.15, 0.15, length, 16);
    
    const frontGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
    frontGutter.rotation.z = Math.PI / 2;
    frontGutter.position.set(0, buildingHeight + 0.6, width/2 + 0.4);
    frontGutter.castShadow = true;
    group.add(frontGutter);
    
    const backGutter = new THREE.Mesh(gutterGeometry, gutterMaterial);
    backGutter.rotation.z = Math.PI / 2;
    backGutter.position.set(0, buildingHeight + 0.6, -width/2 - 0.4);
    backGutter.castShadow = true;
    group.add(backGutter);
    
    const sideGutterGeometry = new THREE.CylinderGeometry(0.15, 0.15, width, 16);
    
    const leftGutter = new THREE.Mesh(sideGutterGeometry, gutterMaterial);
    leftGutter.rotation.x = Math.PI / 2;
    leftGutter.position.set(-length/2 - 0.4, buildingHeight + 0.6, 0);
    leftGutter.castShadow = true;
    group.add(leftGutter);
    
    const rightGutter = new THREE.Mesh(sideGutterGeometry, gutterMaterial);
    rightGutter.rotation.x = Math.PI / 2;
    rightGutter.position.set(length/2 + 0.4, buildingHeight + 0.6, 0);
    rightGutter.castShadow = true;
    group.add(rightGutter);
  };

  const createRealisticWaterTank = (group, height, roofLength, roofWidth) => {
    const tankRadius = 2.5;
    const tankPosition = new THREE.Vector3(roofLength/2 + 6, height/2 + 0.5, 0);
    
    // Tank body
    const tankGeometry = new THREE.CylinderGeometry(tankRadius, tankRadius, height, 24);
    const tankMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x2C5F5A,
      shininess: 40,
      specular: 0x333333
    });
    const tank = new THREE.Mesh(tankGeometry, tankMaterial);
    tank.position.copy(tankPosition);
    tank.castShadow = true;
    tank.receiveShadow = true;
    group.add(tank);
    
    // Foundation
    const foundationGeometry = new THREE.CylinderGeometry(tankRadius + 0.5, tankRadius + 0.5, 0.8, 24);
    const foundationMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x696969
    });
    const foundation = new THREE.Mesh(foundationGeometry, foundationMaterial);
    foundation.position.set(tankPosition.x, 0.4, tankPosition.z);
    foundation.castShadow = true;
    foundation.receiveShadow = true;
    group.add(foundation);
    
    // Water
    const waterLevel = height * 0.7;
    const waterGeometry = new THREE.CylinderGeometry(tankRadius - 0.15, tankRadius - 0.15, waterLevel, 24);
    const waterMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x006BB3,
      transparent: true,
      opacity: 0.8,
      shininess: 100,
      specular: 0xFFFFFF
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.position.set(tankPosition.x, waterLevel/2 + 0.5, tankPosition.z);
    group.add(water);
    
    // Tank lid
    const lidGeometry = new THREE.CylinderGeometry(tankRadius + 0.1, tankRadius + 0.1, 0.25, 24);
    const lidMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x1C3F3A,
      shininess: 30
    });
    const lid = new THREE.Mesh(lidGeometry, lidMaterial);
    lid.position.set(tankPosition.x, height + 0.62, tankPosition.z);
    lid.castShadow = true;
    group.add(lid);
  };

  const createEnhancedPipeSystem = (group, roofLength, roofWidth, tankHeight) => {
    const pipeRadius = 0.12;
    const pipeMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x4A5568,
      shininess: 50,
      specular: 0x222222
    });
    
    const buildingHeight = 12;
    const tankX = roofLength/2 + 6;
    const downspoutX = roofLength/2 + 0.4;
    const downspoutZ = roofWidth/2 + 0.4;
    
    // Downspout
    const downspoutGeometry = new THREE.CylinderGeometry(pipeRadius, pipeRadius, buildingHeight + 0.6, 16);
    const downspout = new THREE.Mesh(downspoutGeometry, pipeMaterial);
    downspout.position.set(downspoutX, (buildingHeight + 0.6)/2, downspoutZ);
    downspout.castShadow = true;
    group.add(downspout);
    
    // Horizontal pipe
    const hPipeLength = Math.abs(tankX - downspoutX);
    const hPipeGeometry = new THREE.CylinderGeometry(pipeRadius, pipeRadius, hPipeLength, 16);
    const hPipe = new THREE.Mesh(hPipeGeometry, pipeMaterial);
    hPipe.rotation.z = Math.PI / 2;
    hPipe.position.set(downspoutX + hPipeLength/2, 0.5, downspoutZ);
    hPipe.castShadow = true;
    group.add(hPipe);
    
    // Vertical connection
    const vPipeLength = Math.abs(downspoutZ);
    if(vPipeLength > 0.1) {
      const vPipeGeometry = new THREE.CylinderGeometry(pipeRadius, pipeRadius, vPipeLength, 16);
      const vPipe = new THREE.Mesh(vPipeGeometry, pipeMaterial);
      vPipe.rotation.x = Math.PI / 2;
      vPipe.position.set(tankX, 0.5, downspoutZ/2);
      vPipe.castShadow = true;
      group.add(vPipe);
    }
    
    // Tank inlet pipe
    const inletGeometry = new THREE.CylinderGeometry(pipeRadius, pipeRadius, 2, 16);
    const inletPipe = new THREE.Mesh(inletGeometry, pipeMaterial);
    inletPipe.position.set(tankX, 1.5, 0);
    inletPipe.castShadow = true;
    group.add(inletPipe);
  };

  const createEnhancedRechargePit = (group) => {
    // Recharge pit
    const pitGeometry = new THREE.CylinderGeometry(3.5, 2.8, 2.5, 20);
    const pitMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x8B7355
    });
    const pit = new THREE.Mesh(pitGeometry, pitMaterial);
    pit.position.set(17, -0.8, 0);
    pit.receiveShadow = true;
    group.add(pit);
    
    // Concrete rim
    const rimGeometry = new THREE.CylinderGeometry(3.8, 3.8, 0.3, 20);
    const rimMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x808080
    });
    const rim = new THREE.Mesh(rimGeometry, rimMaterial);
    rim.position.set(17, 0.45, 0);
    rim.castShadow = true;
    group.add(rim);
    
    // Metal cover
    const coverGeometry = new THREE.CylinderGeometry(3.6, 3.6, 0.15, 20);
    const coverMaterial = new THREE.MeshPhongMaterial({ 
      color: 0x2F4F4F,
      shininess: 60
    });
    const cover = new THREE.Mesh(coverGeometry, coverMaterial);
    cover.position.set(17, 0.7, 0);
    cover.castShadow = true;
    group.add(cover);
    
    // Filter layers
    const layerColors = [0x654321, 0xDEB887, 0x708090];
    
    for(let i = 0; i < 3; i++) {
      const layerGeometry = new THREE.CylinderGeometry(3.2, 2.6, 0.4, 20);
      const layerMaterial = new THREE.MeshPhongMaterial({ 
        color: layerColors[i]
      });
      const layer = new THREE.Mesh(layerGeometry, layerMaterial);
      layer.position.set(17, -0.3 - (i * 0.5), 0);
      group.add(layer);
    }
  };

  const createEnvironmentalElements = (group, roofLength, roofWidth) => {
    // Trees
    const treeTrunkMaterial = new THREE.MeshPhongMaterial({ color: 0x8B4513 });
    const treeFoliageMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
    
    const treePositions = [
      [-roofLength - 8, 0, -roofWidth - 5],
      [roofLength + 12, 0, roofWidth + 5],
      [-roofLength - 5, 0, roofWidth + 8],
      [roofLength + 15, 0, -roofWidth - 8]
    ];
    
    treePositions.forEach(pos => {
      // Tree trunk
      const trunkGeometry = new THREE.CylinderGeometry(0.8, 1, 8, 12);
      const trunk = new THREE.Mesh(trunkGeometry, treeTrunkMaterial);
      trunk.position.set(pos[0], 4, pos[2]);
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      group.add(trunk);
      
      // Tree foliage
      const foliageGeometry = new THREE.SphereGeometry(4, 16, 16);
      const foliage = new THREE.Mesh(foliageGeometry, treeFoliageMaterial);
      foliage.position.set(pos[0], 10, pos[2]);
      foliage.castShadow = true;
      foliage.receiveShadow = true;
      group.add(foliage);
    });
    
    // Pathway
    const pathGeometry = new THREE.BoxGeometry(3, 0.1, roofWidth * 2);
    const pathMaterial = new THREE.MeshLambertMaterial({ color: 0x696969 });
    const path = new THREE.Mesh(pathGeometry, pathMaterial);
    path.position.set(-roofLength/2 - 3, 0.05, 0);
    path.receiveShadow = true;
    group.add(path);
    
    // Decorative plants
    const plantMaterial = new THREE.MeshLambertMaterial({ color: 0x90EE90 });
    for(let i = 0; i < 8; i++) {
      const plantGeometry = new THREE.ConeGeometry(0.5, 2, 8);
      const plant = new THREE.Mesh(plantGeometry, plantMaterial);
      plant.position.set(
        (Math.random() - 0.5) * 60,
        1,
        (Math.random() - 0.5) * 60
      );
      plant.castShadow = true;
      group.add(plant);
    }
  };

  const animate = () => {
    if (cameraRef.current) {
      updateCameraPosition(cameraRef.current);
    }
    
    if (rendererRef.current && sceneRef.current && cameraRef.current) {
      rendererRef.current.render(sceneRef.current, cameraRef.current);
    }
    
    animationIdRef.current = requestAnimationFrame(animate);
  };

  const cleanup = () => {
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
    }
    
    if (rendererRef.current && mountRef.current) {
      mountRef.current.removeChild(rendererRef.current.domElement);
      rendererRef.current.dispose();
    }
  };

  const resetView = () => {
    setCameraControls({
      distance: 50,
      theta: Math.PI / 4,
      phi: Math.PI / 3,
      target: new THREE.Vector3(0, 5, 0)
    });
  };

  const handleDimensionChange = (dimension, value) => {
    setDimensions(prev => ({
      ...prev,
      [dimension]: parseFloat(value)
    }));
  };

  const calculateSystemInfo = () => {
    const { roofLength, roofWidth, tankHeight } = dimensions;
    const roofArea = roofLength * roofWidth;
    const tankRadius = 2.5;
    const tankCapacity = Math.PI * tankRadius * tankRadius * tankHeight;
    const annualRainfall = 1000; // mm
    const collectionEfficiency = 0.8;
    const annualCollection = roofArea * (annualRainfall / 1000) * collectionEfficiency;
    
    return {
      roofArea: roofArea.toFixed(1),
      tankCapacity: tankCapacity.toFixed(1),
      annualCollection: annualCollection.toFixed(1),
      collectionEfficiency: (collectionEfficiency * 100),
      waterSavings: (annualCollection * 1000).toFixed(0)
    };
  };

  const systemInfo = calculateSystemInfo();

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ margin: 0, color: '#2c5aa0' }}>🏠 3D Rainwater Harvesting System</h2>
        <button
          onClick={onClose}
          style={{
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          ✕ Close
        </button>
      </div>

      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        {/* 3D Canvas */}
        <div 
          ref={mountRef} 
          style={{ 
            flex: 1, 
            cursor: 'grab',
            position: 'relative'
          }}
        />

        {/* Controls Panel */}
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '15px',
          borderRadius: '10px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
          width: '250px',
          maxHeight: '80vh',
          overflowY: 'auto'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#2c5aa0', fontSize: '16px' }}>System Controls</h3>
          
          {/* Dimension Controls */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '12px' }}>
              Roof Length: {dimensions.roofLength}m
            </label>
            <input
              type="range"
              min="10"
              max="50"
              step="1"
              value={dimensions.roofLength}
              onChange={(e) => handleDimensionChange('roofLength', e.target.value)}
              style={{ width: '100%', marginBottom: '10px' }}
            />
            
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '12px' }}>
              Roof Width: {dimensions.roofWidth}m
            </label>
            <input
              type="range"
              min="10"
              max="40"
              step="1"
              value={dimensions.roofWidth}
              onChange={(e) => handleDimensionChange('roofWidth', e.target.value)}
              style={{ width: '100%', marginBottom: '10px' }}
            />
            
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '12px' }}>
              Tank Height: {dimensions.tankHeight}m
            </label>
            <input
              type="range"
              min="2"
              max="8"
              step="0.5"
              value={dimensions.tankHeight}
              onChange={(e) => handleDimensionChange('tankHeight', e.target.value)}
              style={{ width: '100%', marginBottom: '15px' }}
            />
          </div>

          {/* Action Buttons */}
          <div style={{ marginBottom: '15px' }}>
            <button
              onClick={resetView}
              style={{
                width: '100%',
                padding: '8px',
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 'bold',
                marginBottom: '8px'
              }}
            >
              Reset View
            </button>
          </div>

          {/* System Information */}
          <div style={{
            background: '#f8f9fa',
            padding: '10px',
            borderRadius: '5px',
            fontSize: '11px'
          }}>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '12px' }}>System Information</h4>
            <div style={{ lineHeight: '1.4' }}>
              <strong>Roof Area:</strong> {systemInfo.roofArea} m²<br/>
              <strong>Tank Capacity:</strong> {systemInfo.tankCapacity} m³<br/>
              <strong>Annual Collection:</strong> {systemInfo.annualCollection} m³<br/>
              <strong>Efficiency:</strong> {systemInfo.collectionEfficiency}%<br/>
              <strong>Water Savings:</strong> ~{systemInfo.waterSavings} L/year
            </div>
          </div>

          {/* Legend */}
          <div style={{ marginTop: '15px' }}>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '12px' }}>Legend</h4>
            <div style={{ fontSize: '10px', lineHeight: '1.3' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '3px' }}>
                <div style={{ width: '12px', height: '12px', background: '#8B4513', marginRight: '6px', borderRadius: '2px' }}></div>
                <span>Building Structure</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '3px' }}>
                <div style={{ width: '12px', height: '12px', background: '#FF6B6B', marginRight: '6px', borderRadius: '2px' }}></div>
                <span>Roof Collection Area</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '3px' }}>
                <div style={{ width: '12px', height: '12px', background: '#4ECDC4', marginRight: '6px', borderRadius: '2px' }}></div>
                <span>Water Tank</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '3px' }}>
                <div style={{ width: '12px', height: '12px', background: '#45B7D1', marginRight: '6px', borderRadius: '2px' }}></div>
                <span>Pipes & Gutters</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '3px' }}>
                <div style={{ width: '12px', height: '12px', background: '#96CEB4', marginRight: '6px', borderRadius: '2px' }}></div>
                <span>Ground Recharge Pit</span>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div style={{
            marginTop: '15px',
            background: 'rgba(0, 0, 0, 0.7)',
            color: 'white',
            padding: '8px',
            borderRadius: '5px',
            fontSize: '10px'
          }}>
            <strong>Controls:</strong><br/>
            • Drag to rotate view<br/>
            • Scroll to zoom in/out<br/>
            • Right-click drag to pan
          </div>
        </div>
      </div>
    </div>
  );
};

export default RainwaterHarvesting3D;
