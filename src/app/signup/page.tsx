'use client'

import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function SignUpPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()  
    setError('')
    setLoading(true)

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    setLoading(false)

    if (error) {  
      setError(error.message)
      toast.error(error.message, {
        style: {
          background: '#e50914',
          color: '#fff',
          fontWeight: 'bold',
        },
      })
    } else {
      toast.success('Sign-up successful! Please check your email.', {
        style: {
          background: '#16a34a',
          color: '#fff',
          fontWeight: 'bold',
        },
      })
      router.push('/signin')
    }
  }

  return (
    <div className="relative min-h-screen w-screen bg-black text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_large.jpg"
          alt="Netflix Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Netflix Logo */}
      <div className="absolute top-6 left-8 z-20">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
          alt="Netflix Logo"
          className="w-32"
        />
      </div>

      {/* Sign Up Form */}
      <div className="relative z-20 flex items-center justify-center min-h-screen px-4">
        <div className="bg-black/75 p-10 rounded-md w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-center">Sign Up</h2>

          <form onSubmit={handleSignUp} className="space-y-4">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded bg-transparent border border-gray-500 placeholder-gray-400 focus:outline-none focus:border-white"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 rounded bg-transparent border border-gray-500 placeholder-gray-400 focus:outline-none focus:border-white"
              required
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded"
            >
              {loading ? 'Creating account...' : 'Sign Up'}
            </button>
          </form>

          <p className="text-sm text-center text-gray-400 mt-4">
            Already a member?{' '}
            <a href="/signin" className="text-white hover:underline">
              Sign in now
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
