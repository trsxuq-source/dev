import { Logo } from '@/components/layout/logo'
import { Button } from '@/components/ui/button'
import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-muted/40 border-t'>
      <div className='mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8'>
        <div className='xl:grid xl:grid-cols-3 xl:gap-8'>
          <div className='space-y-6'>
            <Logo className='h-8 w-auto' />
            <p className='text-sm leading-6 text-muted-foreground'>
              Crafting innovative digital solutions that transform ideas into
              exceptional web experiences.
            </p>
            <div className='flex space-x-4'>
              <Button variant='ghost' size='icon' asChild>
                <Link
                  href='https://github.com/devaplex'
                  target='_blank'
                  rel='noreferrer'
                >
                  <Github className='h-5 w-5' />
                  <span className='sr-only'>GitHub</span>
                </Link>
              </Button>
              <Button variant='ghost' size='icon' asChild>
                <Link
                  href='https://www.youtube.com/@devaplex1'
                  target='_blank'
                  rel='noreferrer'
                >
                  <Youtube className='h-5 w-5' />
                  <span className='sr-only'>Youtube</span>
                </Link>
              </Button>
              <Button variant='ghost' size='icon' asChild>
                <Link
                  href='https://www.linkedin.com/company/devaplex/'
                  target='_blank'
                  rel='noreferrer'
                >
                  <Linkedin className='h-5 w-5' />
                  <span className='sr-only'>LinkedIn</span>
                </Link>
              </Button>
              <Button variant='ghost' size='icon' asChild>
                <Link
                  href='https://www.facebook.com/devaplex1'
                  target='_blank'
                  rel='noreferrer'
                >
                  <Facebook className='h-5 w-5' />
                  <span className='sr-only'>Facebook</span>
                </Link>
              </Button>
            </div>
          </div>
          <div className='mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0'>
            <div className='md:grid md:grid-cols-2 md:gap-8'>
              <div>
                <h3 className='text-sm font-medium'>Navigation</h3>
                <ul className='mt-4 space-y-2'>
                  {[
                    { name: 'Home', href: '/' },
                    { name: 'About', href: '/about' },
                    { name: 'Services', href: '/services' },
                    { name: 'Portfolio', href: '/portfolio' },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className='text-sm text-muted-foreground hover:text-foreground transition-colors'
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className='mt-10 md:mt-0'>
                <h3 className='text-sm font-medium'>Resources</h3>
                <ul className='mt-4 space-y-2'>
                  {[
                    { name: 'Blog', href: '/blog' },
                    { name: 'Careers', href: '/careers' },
                    { name: 'Contact', href: '/contact' },
                    { name: 'Privacy Policy', href: '/privacy' },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className='text-sm text-muted-foreground hover:text-foreground transition-colors'
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className='md:grid md:grid-cols-2 md:gap-8'>
              <div>
                <h3 className='text-sm font-medium'>Services</h3>
                <ul className='mt-4 space-y-2'>
                  {[
                    {
                      name: 'Frontend Development',
                      href: '/services#frontend',
                    },
                    { name: 'Backend Development', href: '/services#backend' },
                    { name: 'UI/UX Design', href: '/services#design' },
                    { name: 'API Integration', href: '/services#api' },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className='text-sm text-muted-foreground hover:text-foreground transition-colors'
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className='mt-10 md:mt-0'>
                <h3 className='text-sm font-medium'>Contact</h3>
                <ul className='mt-4 space-y-4'>
                  <li className='flex gap-2'>
                    <MapPin className='h-5 w-5 flex-shrink-0 text-muted-foreground' />
                    <span className='text-sm text-muted-foreground'>
                      Ashulia Saver Dhaka, Dhaka, Saver 1340, BD
                    </span>
                  </li>
                  <li className='flex gap-2'>
                    <Phone className='h-5 w-5 flex-shrink-0 text-muted-foreground' />
                    <span className='text-sm text-muted-foreground'>
                      01703-037586
                    </span>
                  </li>
                  <li className='flex gap-2'>
                    <Mail className='h-5 w-5 flex-shrink-0 text-muted-foreground' />
                    <span className='text-sm text-muted-foreground'>
                      devaplex1@gmail.com
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className='mt-12 border-t border-border pt-8'>
          <p className='text-sm text-muted-foreground'>
            &copy; {currentYear} DevCraft Studios. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
