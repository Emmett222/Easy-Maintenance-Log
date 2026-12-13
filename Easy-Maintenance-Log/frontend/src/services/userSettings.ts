import api from "./api";

export interface UserSettings {
  id: number;
  upcoming_miles_hide: number;
  upcoming_time_hide: number; // In weeks
}

/**
 * Asynchronous function that gets the current user's settings.
 *
 * @returns Promise of the current user's settings.
 */
export const getUserSettings = async (): Promise<UserSettings> => {
  const response = await api.get<UserSettings>("/api/user_settings/me/");
  return response.data;
};

/**
 * Changes the amount of miles past the current miles for a upcoming
 * reminder to hide.
 * 
 * @param miles The new miles.
 * @returns Promise of the new user settings data.
 */
export const changeUpcomingMiles = async (miles: number) => {
    const data = {upcoming_miles_hide: miles}
    const response = await api.patch('/api/user_settings/me/', data);
    return response.data
}

/**
 * Changes the amount of time past the current time for a upcoming
 * reminder to hide.
 * 
 * @param time The new time.
 * @returns Promise of the new user settings data.
 */
export const changeUpcomingTime = async (miles: number) => {
    const data = {upcoming_time_hide: miles}
    const response = await api.patch('/api/user_settings/me/', data);
    return response.data
}
