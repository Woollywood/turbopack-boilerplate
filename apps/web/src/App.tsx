import { Button } from '@repo/ui/components/button'
import { cn } from '@repo/ui/utils/helpers/shadcn/utils'
import React from 'react'

import { useUserControllerGetUserList } from '../../../packages/api/src/generated/default'

export const App: React.FC = () => {
  const { data } = useUserControllerGetUserList()

  console.log({ data })

  return (
    <div
      className={cn(
        'flex min-h-svh flex-col items-center justify-center'
      )}
    >
      <Button>Click me</Button>
    </div>
  )
}
