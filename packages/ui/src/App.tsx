import React from 'react'

import { Button } from './components/button'

export const App: React.FC = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Button>Click me</Button>
    </div>
  )
}
