'use client'

import dynamic from 'next/dynamic'

const BuildingViewer = dynamic(() => import('./BuildingViewer'), {
  ssr: false,
})

export default function Home() {
  return <BuildingViewer />
}
