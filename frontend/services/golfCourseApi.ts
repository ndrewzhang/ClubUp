import axios from 'axios';
import { GolfCourse } from '../types';

const BASE_URL = 'https://api.golfcourseapi.com/v1';
const API_KEY = process.env.EXPO_PUBLIC_GOLF_API_KEY || '';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Key ${API_KEY}`,
  },
});

export const searchCourses = async (query: string): Promise<GolfCourse[]> => {
  try {
    const response = await axiosInstance.get('/search', {
      params: { search_query: query },
    });
    return response.data.courses || [];
  } catch (error) {
    console.error('Error searching courses:', error);
    return [];
  }
};

export const getCourseById = async (id: number): Promise<GolfCourse | null> => {
  try {
    const response = await axiosInstance.get(`/courses/${id}`);
    return response.data.course || null;
  } catch (error) {
    console.error(`Error fetching course ${id}:`, error);
    return null;
  }
};

export const getCoursesByLocation = async (
  latitude: number,
  longitude: number,
  radiusMiles: number = 50
): Promise<GolfCourse[]> => {
  try {
    const response = await axiosInstance.get('/courses-by-location', {
      params: { latitude, longitude, radius_miles: radiusMiles },
    });
    return response.data.courses || [];
  } catch (error) {
    console.error('Error fetching courses by location:', error);
    return [];
  }
};

export const getTopRatedCourses = async (limit: number = 20): Promise<GolfCourse[]> => {
  try {
    const response = await axiosInstance.get('/top-rated', {
      params: { limit },
    });
    return response.data.courses || [];
  } catch (error) {
    console.error('Error fetching top-rated courses:', error);
    return [];
  }
};
