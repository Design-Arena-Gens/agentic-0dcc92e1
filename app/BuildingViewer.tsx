'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Text } from '@react-three/drei'
import { useState } from 'react'

// Convert feet to meters for proper 3D rendering (1 foot = 0.3048 meters)
const FEET_TO_METERS = 0.3048

const Building = () => {
  // Dimensions in feet converted to meters
  const hallLength = 24 * FEET_TO_METERS
  const hallWidth = 12 * FEET_TO_METERS
  const roomLength = 12 * FEET_TO_METERS
  const roomWidth = 11 * FEET_TO_METERS
  const height = 11.6 * FEET_TO_METERS
  const wallThickness = 0.2

  const totalWidth = hallWidth + 2 * roomWidth
  const totalLength = hallLength

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[totalLength, 0.1, totalWidth]} />
        <meshStandardMaterial color="#d4d4d4" />
      </mesh>

      {/* Hall floor (lighter color) */}
      <mesh position={[0, 0.06, 0]} receiveShadow>
        <boxGeometry args={[hallLength, 0.01, hallWidth]} />
        <meshStandardMaterial color="#e8e8e8" />
      </mesh>

      {/* Hall walls */}
      {/* Front wall of hall */}
      <mesh position={[hallLength / 2, height / 2, 0]} castShadow>
        <boxGeometry args={[wallThickness, height, hallWidth]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      {/* Back wall of hall */}
      <mesh position={[-hallLength / 2, height / 2, 0]} castShadow>
        <boxGeometry args={[wallThickness, height, hallWidth]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>

      {/* Left Rooms (2 rooms on left side) */}
      {/* Room 1 Left Front */}
      <mesh position={[roomLength / 2, 0.06, (hallWidth / 2 + roomWidth / 2)]} receiveShadow>
        <boxGeometry args={[roomLength, 0.01, roomWidth]} />
        <meshStandardMaterial color="#f0e6d8" />
      </mesh>
      {/* Room 1 Left Front - Walls */}
      <mesh position={[roomLength / 2, height / 2, hallWidth / 2 + roomWidth]} castShadow>
        <boxGeometry args={[roomLength, height, wallThickness]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[roomLength, height / 2, hallWidth / 2 + roomWidth / 2]} castShadow>
        <boxGeometry args={[wallThickness, height, roomWidth]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[0, height / 2, hallWidth / 2 + roomWidth / 2]} castShadow>
        <boxGeometry args={[wallThickness, height, roomWidth]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[roomLength / 2, height / 2, hallWidth / 2]} castShadow>
        <boxGeometry args={[roomLength - 2, height, wallThickness]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>

      {/* Room 2 Left Back */}
      <mesh position={[-roomLength / 2, 0.06, (hallWidth / 2 + roomWidth / 2)]} receiveShadow>
        <boxGeometry args={[roomLength, 0.01, roomWidth]} />
        <meshStandardMaterial color="#f0e6d8" />
      </mesh>
      {/* Room 2 Left Back - Walls */}
      <mesh position={[-roomLength / 2, height / 2, hallWidth / 2 + roomWidth]} castShadow>
        <boxGeometry args={[roomLength, height, wallThickness]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[-roomLength, height / 2, hallWidth / 2 + roomWidth / 2]} castShadow>
        <boxGeometry args={[wallThickness, height, roomWidth]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[-roomLength / 2, height / 2, hallWidth / 2]} castShadow>
        <boxGeometry args={[roomLength - 2, height, wallThickness]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>

      {/* Right Rooms (2 rooms on right side) */}
      {/* Room 3 Right Front */}
      <mesh position={[roomLength / 2, 0.06, -(hallWidth / 2 + roomWidth / 2)]} receiveShadow>
        <boxGeometry args={[roomLength, 0.01, roomWidth]} />
        <meshStandardMaterial color="#f0e6d8" />
      </mesh>
      {/* Room 3 Right Front - Walls */}
      <mesh position={[roomLength / 2, height / 2, -(hallWidth / 2 + roomWidth)]} castShadow>
        <boxGeometry args={[roomLength, height, wallThickness]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[roomLength, height / 2, -(hallWidth / 2 + roomWidth / 2)]} castShadow>
        <boxGeometry args={[wallThickness, height, roomWidth]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[0, height / 2, -(hallWidth / 2 + roomWidth / 2)]} castShadow>
        <boxGeometry args={[wallThickness, height, roomWidth]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[roomLength / 2, height / 2, -hallWidth / 2]} castShadow>
        <boxGeometry args={[roomLength - 2, height, wallThickness]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>

      {/* Room 4 Right Back */}
      <mesh position={[-roomLength / 2, 0.06, -(hallWidth / 2 + roomWidth / 2)]} receiveShadow>
        <boxGeometry args={[roomLength, 0.01, roomWidth]} />
        <meshStandardMaterial color="#f0e6d8" />
      </mesh>
      {/* Room 4 Right Back - Walls */}
      <mesh position={[-roomLength / 2, height / 2, -(hallWidth / 2 + roomWidth)]} castShadow>
        <boxGeometry args={[roomLength, height, wallThickness]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[-roomLength, height / 2, -(hallWidth / 2 + roomWidth / 2)]} castShadow>
        <boxGeometry args={[wallThickness, height, roomWidth]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>
      <mesh position={[-roomLength / 2, height / 2, -hallWidth / 2]} castShadow>
        <boxGeometry args={[roomLength - 2, height, wallThickness]} />
        <meshStandardMaterial color="#c9b8a0" />
      </mesh>

      {/* Staircase in corner of hall */}
      <group position={[-hallLength / 2 + 1.5, 0, -hallWidth / 2 + 1]}>
        {/* Stair steps */}
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh key={i} position={[0, i * 0.2, i * 0.25]} castShadow>
            <boxGeometry args={[1.2, 0.15, 0.3]} />
            <meshStandardMaterial color="#8b7355" />
          </mesh>
        ))}
        {/* Stair railing */}
        <mesh position={[0.6, 1.2, 1.5]} castShadow>
          <boxGeometry args={[0.05, 2.4, 3]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
      </group>

      {/* Labels */}
      <Text
        position={[0, height + 0.5, 0]}
        fontSize={0.5}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        HALL
      </Text>
      <Text
        position={[0, 0.3, 0]}
        fontSize={0.3}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        24 ft x 12 ft
      </Text>

      <Text
        position={[roomLength / 2, 0.3, hallWidth / 2 + roomWidth / 2]}
        fontSize={0.25}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        ROOM 1{'\n'}12x11 ft
      </Text>

      <Text
        position={[-roomLength / 2, 0.3, hallWidth / 2 + roomWidth / 2]}
        fontSize={0.25}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        ROOM 2{'\n'}12x11 ft
      </Text>

      <Text
        position={[roomLength / 2, 0.3, -(hallWidth / 2 + roomWidth / 2)]}
        fontSize={0.25}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        ROOM 3{'\n'}12x11 ft
      </Text>

      <Text
        position={[-roomLength / 2, 0.3, -(hallWidth / 2 + roomWidth / 2)]}
        fontSize={0.25}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        ROOM 4{'\n'}12x11 ft
      </Text>

      <Text
        position={[-hallLength / 2 + 1.5, 1, -hallWidth / 2 + 1.5]}
        fontSize={0.2}
        color="black"
        anchorX="center"
        anchorY="middle"
      >
        STAIRS
      </Text>
    </group>
  )
}

export default function BuildingViewer() {
  const [viewMode, setViewMode] = useState<'3d' | 'top' | 'front' | 'side'>('3d')

  const getCameraPosition = (): [number, number, number] => {
    switch (viewMode) {
      case 'top':
        return [0, 15, 0.1]
      case 'front':
        return [0, 2, 15]
      case 'side':
        return [15, 2, 0]
      default:
        return [12, 8, 12]
    }
  }

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#1a1a1a' }}>
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        zIndex: 1000,
        display: 'flex',
        gap: '10px',
        flexDirection: 'column',
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <h2 style={{ margin: '0 0 10px 0', fontSize: '18px', fontWeight: 'bold' }}>
          Building Design - Ground Floor
        </h2>
        <div style={{ fontSize: '12px', color: '#666', marginBottom: '10px' }}>
          <div>• Hall: 24 ft × 12 ft</div>
          <div>• 4 Rooms: 12 ft × 11 ft each</div>
          <div>• Height: 11.6 ft</div>
          <div>• Stairs in corner</div>
        </div>
        <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setViewMode('3d')}
            style={{
              padding: '8px 12px',
              background: viewMode === '3d' ? '#007bff' : '#e0e0e0',
              color: viewMode === '3d' ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            3D View
          </button>
          <button
            onClick={() => setViewMode('top')}
            style={{
              padding: '8px 12px',
              background: viewMode === 'top' ? '#007bff' : '#e0e0e0',
              color: viewMode === 'top' ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Top View
          </button>
          <button
            onClick={() => setViewMode('front')}
            style={{
              padding: '8px 12px',
              background: viewMode === 'front' ? '#007bff' : '#e0e0e0',
              color: viewMode === 'front' ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Front View
          </button>
          <button
            onClick={() => setViewMode('side')}
            style={{
              padding: '8px 12px',
              background: viewMode === 'side' ? '#007bff' : '#e0e0e0',
              color: viewMode === 'side' ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            Side View
          </button>
        </div>
        <div style={{ fontSize: '11px', color: '#888', marginTop: '10px' }}>
          Drag to rotate • Scroll to zoom
        </div>
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={getCameraPosition()} />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
        />

        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight position={[-10, 10, -5]} intensity={0.5} />
        <pointLight position={[0, 5, 0]} intensity={0.3} />

        <Building />

        <gridHelper args={[30, 30, '#444', '#222']} position={[0, -0.05, 0]} />
      </Canvas>
    </div>
  )
}
