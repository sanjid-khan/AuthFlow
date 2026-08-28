import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname

    const isPublicPath = 
        path === '/login' || 
        path === '/signup' || 
        path === '/verifyemail' || 
        path === '/resetpassword' || 
        path === '/forgotpassword'

    const token = request.cookies.get('token')?.value || ''

    if (isPublicPath && token) {
        if (path !== '/forgotpassword' && path !== '/resetpassword') {
            return NextResponse.redirect(new URL('/profile', request.nextUrl))
        }
    }

    if (!isPublicPath && !token) {
        return NextResponse.redirect(new URL('/login', request.nextUrl))
    }
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ]
}