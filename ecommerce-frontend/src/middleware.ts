import { NextRequest, NextResponse } from "next/server";
import { getUserSession, verifyUserToken, getTrackingSession } from "./lib/auth/session";
import { fetchData } from "./lib/service";
import { TEST_MODE } from "./lib/server-constants";
import { UNDER_MAINTENANCE } from "./lib/server-constants";

export default async function middleware(req: NextRequest) {
    // To check if route is protected
    const currentPath = req.nextUrl.pathname;

    const protectedRoutes = ['/account', /^\/admin/, '/login', '/signup'];
    const isProtectedRoute = protectedRoutes.some(route =>
        typeof route === 'string' ? route === currentPath : route.test(currentPath)
    );


    // Paths that should bypass middleware
    const allowedPaths = [
        '/scripts/pixel.js',          // Allow pixel script
        // Add any other paths that should bypass maintenance mode
    ]
    if (allowedPaths.some(allowedPath => currentPath.startsWith(allowedPath))) {
        return NextResponse.next()
    }


    // Check if under maintenance
    if (UNDER_MAINTENANCE) {
        if (currentPath !== '/maintenance') {
            return NextResponse.redirect(new URL('/maintenance', req.url));
        }
        return NextResponse.next();
    }

    // META HAZIRAN PRICING TEST
    // Check for your special adset parameter (customize this to your needs)
    const isAdsetUser = req.nextUrl.searchParams.get("utm_user") === "ab_test_user"
    // Only set cookie if user doesn't already have it and is coming from adset
    const existingCookie = req.cookies.get("is_ab_test_user")
    if (isAdsetUser && !existingCookie) {
        const response = NextResponse.next()
        // Set cookie that expires in 14 days
        response.cookies.set("is_ab_test_user", "true", {
            maxAge: 14 * 24 * 60 * 60, // 14 days
            httpOnly: false, // Allow client-side access
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        })
        return response
    }

    // create tracking session if there is not one
    let trackCookie = req.cookies.get('trackCookie')
    const validTrack = await fetchData('track/valid/')
    if (validTrack?.value !== trackCookie?.value) {
        try {
            if (!validTrack?.value) {
                throw new Error('Invalid tracking cookie response')
            }
            const response = NextResponse.next()
            response.cookies.set('trackCookie', validTrack.value, {
                httpOnly: true,
                secure: false,
                sameSite: 'strict',
                maxAge: 60 * 60 * 24 * 30,
                path: '/'
            })
            return response
        } catch (error) {
            console.error('Error setting tracking cookie:', error)
            return NextResponse.next() // Continue without tracking cookie if there's an error
        }
    }

    if (currentPath === '/test') {
        return TEST_MODE ? NextResponse.next() : NextResponse.redirect(new URL('/404', req.url));
    }


    if (
        req.method === "POST" &&
        (req.headers.get("content-type")?.includes("application/x-www-form-urlencoded") ||
            req.headers.get("next-action") !== null)
    ) {
        return NextResponse.next();
    }

    if (isProtectedRoute) {
        const token = await getUserSession();

        // Auth redirects
        if (!token && currentPath !== '/login' && currentPath !== '/signup') {
            return NextResponse.redirect(new URL('/login', req.url));
        }
        if (token && (currentPath === '/login' || currentPath === '/signup')) {
            return NextResponse.redirect(new URL('/', req.url));
        }
        if (!token && (currentPath === '/login' || currentPath === '/signup')) {
            return NextResponse.next();
        }


        if (token) {
            const payload = await verifyUserToken(token);
            if (!payload) {
                return NextResponse.redirect(new URL('/login', req.url));
            }

            // Admin route handling
            if (req.nextUrl.pathname.startsWith('/admin')) {
                try {
                    const user = await fetchData('user/id/' + payload._id)
                    if (!user) {
                        throw new Error('User not found')
                    }

                    const userRole = user.role as string;
                    if (userRole !== 'admin') {
                        return NextResponse.redirect(new URL('/', req.url));
                    }

                    const response = NextResponse.next();
                    response.headers.set('X-User-role', userRole);
                    return response;
                } catch (error) {
                    console.error('Error fetching user data:', error)
                    return NextResponse.redirect(new URL('/login', req.url));
                }
            }
        }

        // 4. Render route
        return NextResponse.next();
    }
}

// Routes
export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)']
}