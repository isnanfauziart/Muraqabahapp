import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // refreshing the auth token
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Define protected routes that require authentication
  const isAppRoute = request.nextUrl.pathname.startsWith('/dashboard') || 
                     request.nextUrl.pathname.startsWith('/jurnal') || 
                     request.nextUrl.pathname.startsWith('/amal');
                     
  const isOnboardingRoute = request.nextUrl.pathname.startsWith('/onboarding');

  // If trying to access protected routes without being logged in, redirect to login
  if (!user && (isAppRoute || isOnboardingRoute)) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // Check trial limits / payment status for /app routes
  if (user && isAppRoute) {
    // We would ideally fetch the profile here to check has_paid and trial_entries_used.
    // For middleware, fetching DB on every request can be heavy.
    // In a real scenario, this check could be part of the layout or page loader,
    // or we store this state in the user app_metadata.
    // We will leave the DB check for the actual pages for now to keep middleware fast.
  }

  // If user is logged in but goes to login/signup, redirect to dashboard
  const isAuthRoute = request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/signup');
  if (user && isAuthRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
