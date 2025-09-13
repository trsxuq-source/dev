import { Code2 } from 'lucide-react'

interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Code2 className='h-8 w-8 text-primary' />
      <span className='font-bold text-xl'>Devaplex</span>
    </div>
  )
}
