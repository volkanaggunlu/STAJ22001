"use server"
import axios from 'axios';

import { API_BASE_URL } from '@/lib/server-constants.js';
import { getCartSession, getTrackingSession, getUserSession, } from './auth/session';
import { headers } from 'next/headers';

export const getAuthHeaders = async (getSessionId = true, getSessionToken = true, getTrackCookie = true): Promise<{ 'Authorization': string, 'Cookie': string }> => {
    const sessionId = await getCartSession();
    const sessionToken = await getUserSession();
    const trackCookie = await getTrackingSession();

    const addTrackAndCart = sessionId && trackCookie && getTrackCookie && getSessionId;
    const addCart = sessionId && getSessionId;
    const addTrack = trackCookie && getTrackCookie;
    const addToken = sessionToken && getSessionToken;

    let headers = {
        'Authorization': '',
        'Cookie': '',
    };

    headers = {
        'Authorization': addToken ? `Bearer ${sessionToken}` : '',
        'Cookie': addTrackAndCart ? `session_id=${sessionId}; trackCookie=${trackCookie}` : addCart ? `sessionId=${sessionId}` : addTrack ? `trackCookie=${trackCookie}` : '',
    }

    return headers;
}
// Function to fetch data from the API
export const fetchData = async (endpoint: string, noSessionHeaders?: boolean) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/${endpoint}`, {
            headers: noSessionHeaders ? await getAuthHeaders(false) : await getAuthHeaders()
        });
        return response.data;
    } catch (error: any) {
        console.error('Error fetching data:', error);
        return error.response.data
    }
};

// Function to create data via the API
export const sendData = async (endpoint: string, data: any, contentType: string = "") => {
    try {
        const headers = await getAuthHeaders();
        const response = await axios.post(`${API_BASE_URL}/${endpoint}`, data, {
            headers: contentType ? { ...headers, 'Content-Type': contentType } : headers
        });
        return response.data;
    } catch (error: any) {
        console.error('Error creating data:', error);
        return error.response.data
    }
};

// Function to update data via the API
export const updateData = async (endpoint: string, id: string, data: any) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${endpoint}/${id}`, data, {
            headers: await getAuthHeaders()
        });
        return response.data;
    } catch (error: any) {
        console.error('Error updating data:', error);
        return error.response.data
    }
};

// Function to delete data via the API
export const deleteData = async (endpoint: string, id = "") => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/${endpoint}/${id}`, {
            headers: await getAuthHeaders()
        });
        return response.data;
    } catch (error: any) {
        console.error('Error deleting data:', error);
        return error.response.data
    }
};


export async function getIPv4Address(): Promise<string | null> {
    const headersList = headers()
    const forwardedFor = headersList.get('x-forwarded-for')
    // Gets user ip in IPv4 or returns null
    if (!forwardedFor) return null

    const ips = forwardedFor.split(',').map(ip => ip.trim())

    const extractIPv4 = (ip: string): string | null => {
        // Regular IPv4
        const ipv4Regex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/
        const match = ip.match(ipv4Regex)
        if (match) {
            // Validate each octet
            if (match.slice(1).every(octet => parseInt(octet) >= 0 && parseInt(octet) <= 255)) {
                return ip
            }
        }

        // IPv6-mapped IPv4
        const ipv6MappedIPv4Regex = /^::ffff:(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/
        const ipv6MappedMatch = ip.match(ipv6MappedIPv4Regex)
        if (ipv6MappedMatch) {
            if (ipv6MappedMatch.slice(1).every(octet => parseInt(octet) >= 0 && parseInt(octet) <= 255)) {
                return ipv6MappedMatch.slice(1).join('.')
            }
        }

        // Embedded IPv4 in IPv6
        const embeddedIPv4Regex = /:(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/
        const embeddedMatch = ip.match(embeddedIPv4Regex)
        if (embeddedMatch) {
            if (embeddedMatch.slice(1).every(octet => parseInt(octet) >= 0 && parseInt(octet) <= 255)) {
                return embeddedMatch.slice(1).join('.')
            }
        }

        return null
    }

    // Find the first valid IPv4 address
    for (const ip of ips) {
        const ipv4 = extractIPv4(ip)
        if (ipv4) return ipv4
    }

    // If no IPv4 address is found, return null
    return null

}