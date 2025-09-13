"use client"

// to find the code relevant to here, search "is_ab_test_user" and "isAbTestUser"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"

export function useAdsetDetection() {
  const [isAbTestUser, setIsAbTestUser] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const searchParams = useSearchParams()

  useEffect(() => {
    // Check if user already has the cookie
    const cookies = document.cookie.split(";")
    const existingCookie = cookies.find((cookie) => cookie.trim().startsWith("is_ab_test_user="))

    if (existingCookie && existingCookie.split("=")[1] === "true") {
      setIsAbTestUser(true)
      setIsLoading(false)
      return
    }

    // Check for adset parameter in URL (only runs once per page load)
    const hasAdsetParam = searchParams.get("utm_user") === "ab_test_user"

    if (hasAdsetParam) {
      // Set cookie for 14 days
      const expiryDate = new Date()
      expiryDate.setDate(expiryDate.getDate() + 14)

      document.cookie = `is_ab_test_user=true; expires=${expiryDate.toUTCString()}; path=/; SameSite=Lax`
      setIsAbTestUser(true)
    }

    setIsLoading(false)
  }, [searchParams])

  return { isAbTestUser, isLoading }
}
