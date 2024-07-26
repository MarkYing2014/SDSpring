import React, { ReactNode } from 'react'
import Link from 'next/link'
import { useUser, useSupabaseClient } from '@supabase/auth-helpers-react'
import { useRouter } from 'next/router'

const Layout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const supabaseClient = useSupabaseClient()
  const user = useUser()
  const router = useRouter()

  const handleSignOut = async () => {
    await supabaseClient.auth.signOut()
    router.push('/signin')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link href="/" className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold text-blue-600">ModernCal</span>
              </Link>
            </div>
            <div className="flex items-center">
              {user && (
                <Link href="/create-event" className="mr-4 text-blue-600 hover:text-blue-800">
                  Create Event
                </Link>
              )}
              {user ? (
                <button
                  onClick={handleSignOut}
                  className="whitespace-nowrap inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                >
                  Sign out
                </button>
              ) : (
                <Link
                  href="/signin"
                  className="whitespace-nowrap inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
      <main className="container mx-auto mt-8 px-4">{children}</main>
    </div>
  )
}

export default Layout
