"use server"
import axios from 'axios';

import { BASIT_KARGO_TOKEN } from '@/lib/server-constants';

// Fetch the list of cities
async function fetchCities() {
  try {
    const response = await axios.get('https://basitkargo.com/api/country/90/cities', {
      headers: {
        Authorization: `Bearer ${BASIT_KARGO_TOKEN}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching cities:', error);
    throw error;
  }
}

// Fetch the list of towns for a given city
async function fetchTowns(cityId: number) {
  try {
    const response = await axios.get(`https://basitkargo.com/api/city/${cityId}/towns`, {
      headers: {
        Authorization: `Bearer ${BASIT_KARGO_TOKEN}`
      }
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching towns for city ID ${cityId}:`, error);
    throw error;
  }
}

// Fetch the list of neighborhoods for a given town in a city
async function fetchNeighborhoods(cityName: string, townName: string) {
  try {
    const response = await axios.get(`https://basitkargo.com/api/city/${cityName}/town/${townName}/neigborhoods`, {
      headers: {
        Authorization: `Bearer ${BASIT_KARGO_TOKEN}`
      }
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching neighborhoods for city ${cityName} and town ${townName}:`, error);
    throw error;
  }
}

export { fetchCities, fetchTowns, fetchNeighborhoods };