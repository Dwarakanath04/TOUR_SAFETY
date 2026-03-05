// Database utility functions for TourSafe
// This file provides helper functions for database operations

export interface ScamReport {
  id: number
  location: string
  city: string
  country: string
  latitude?: number
  longitude?: number
  scam_type: string
  severity: "low" | "medium" | "high"
  description: string
  report_count: number
  created_at: string
  updated_at: string
}

export interface CommunityReport {
  id: number
  user_name: string
  location: string
  city: string
  country: string
  category: "Scam Alert" | "Warning" | "Safety Tip" | "Good Experience"
  title: string
  description: string
  likes: number
  comment_count: number
  verified: boolean
  created_at: string
  updated_at: string
}

export interface EmergencyContact {
  id: number
  country: string
  police: string
  ambulance: string
  fire: string
  created_at: string
  updated_at: string
}

export interface CityFareRate {
  id: number
  city: string
  country: string
  base_fare: number
  per_km_rate: number
  per_min_rate: number
  currency: string
  created_at: string
  updated_at: string
}

export interface SOSAlert {
  id: number
  user_id: string
  latitude?: number
  longitude?: number
  status: "active" | "resolved" | "cancelled"
  activated_at: string
  resolved_at?: string
  created_at: string
}

// Mock database functions for development
// In production, these would connect to your actual database

export async function getScamReports(filters?: {
  city?: string
  severity?: string
  limit?: number
}): Promise<ScamReport[]> {
  // Mock implementation
  // Replace with actual database query
  return []
}

export async function getCommunityReports(filters?: {
  category?: string
  city?: string
  limit?: number
}): Promise<CommunityReport[]> {
  // Mock implementation
  // Replace with actual database query
  return []
}

export async function getEmergencyContacts(): Promise<EmergencyContact[]> {
  // Mock implementation
  // Replace with actual database query
  return []
}

export async function getCityFareRates(): Promise<CityFareRate[]> {
  // Mock implementation
  // Replace with actual database query
  return []
}

export async function createSOSAlert(userId: string, location?: { lat: number; lng: number }): Promise<SOSAlert> {
  // Mock implementation
  // Replace with actual database insert
  return {
    id: 1,
    user_id: userId,
    latitude: location?.lat,
    longitude: location?.lng,
    status: "active",
    activated_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
  }
}

export async function updateSOSAlertStatus(
  alertId: number,
  status: "active" | "resolved" | "cancelled",
): Promise<void> {
  // Mock implementation
  // Replace with actual database update
}

export async function createCommunityReport(report: {
  user_name: string
  location: string
  city: string
  country: string
  category: string
  title: string
  description: string
}): Promise<CommunityReport> {
  // Mock implementation
  // Replace with actual database insert
  return {
    id: 1,
    ...report,
    likes: 0,
    comment_count: 0,
    verified: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  } as CommunityReport
}

export async function createScamReport(report: {
  location: string
  city: string
  country: string
  latitude?: number
  longitude?: number
  scam_type: string
  severity: string
  description: string
}): Promise<ScamReport> {
  // Mock implementation
  // Replace with actual database insert
  return {
    id: 1,
    ...report,
    report_count: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  } as ScamReport
}
