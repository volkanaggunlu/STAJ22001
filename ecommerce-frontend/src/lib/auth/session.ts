import 'server-only'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { JWTPayload, jwtVerify } from 'jose'
import { NODE_ENV } from '../server-constants'

const cookie = {
  name: 'session_token',
  options: { httpOnly: NODE_ENV === "production", secure: NODE_ENV === "production", sameSite: 'strict' as const, path: '/' },
  duration: 30 * 24 * 60 * 60 * 1000, // 30 days (matching the token expiration)
}

const cart_cookie = {
  name: 'session_id',
  options: { httpOnly: NODE_ENV === "production", secure: NODE_ENV === "production", sameSite: 'strict' as const, path: '/' },
  duration: 30 * 24 * 60 * 60 * 1000, // 30 days
}

const track_cookie = {
  name: 'trackCookie',
  options: { httpOnly: NODE_ENV === "production", secure: NODE_ENV === "production", sameSite: 'strict' as const, path: '/' },
  duration: 365
   * 24 * 60 * 60 * 1000, // 365 days
}

const secret = new TextEncoder().encode(process.env.JWT_SECRET)

export async function createSession(token: string) {
  const expires = new Date(Date.now() + cookie.duration)
  cookies().set(cookie.name, token, {...cookie.options, expires})

  redirect('/')
}

export async function createCartSession(sessionId: string) {
  const expires = new Date(Date.now() + cart_cookie.duration)
  cookies().set(cart_cookie.name, sessionId, {...cart_cookie.options, expires})

  return sessionId
}

export async function createTrackingSession(token: string) {
  // Unused as of 16.10.2024
  const expires = new Date(Date.now() + track_cookie.duration)
  cookies().set('trackCookie', token, {...track_cookie.options, expires})
  
}

export async function getSession(): Promise<string | null> {
  const token = cookies().get(cookie.name)?.value ? cookies().get(cookie.name)?.value : cookies().get(cart_cookie.name)?.value

  return token || null
}

export async function getCartSession(): Promise<string | null> {
  const cartId = cookies().get(cart_cookie.name)?.value

  return cartId || null
}

export async function getUserSession(): Promise<string | null> {
  const token = cookies().get(cookie.name)?.value

  return token || null
}

export async function getTrackingSession(): Promise<string | null> {
  const trackCookie = cookies().get(track_cookie.name)?.value

  return trackCookie || null
}

export async function verifyUserToken(token: string): Promise<JWTPayload | null> {
    try {
        const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] });
        return payload;
    } catch (err) {
        console.log('Error verifying token:', err);
        return null;
    }
} 

export async function deleteUserSession() {
  cookies().delete(cookie.name)
  redirect('/')
}

export async function deleteCartSession() {
  cookies().delete(cart_cookie.name)
}