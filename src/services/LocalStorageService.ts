
export class LocalStorageService {
    /**
     * Save data to localStorage with a specific key
     */
    static save<T>(key: string, data: T): void {
      try {
        localStorage.setItem(key, JSON.stringify(data));
      } catch (error) {
        console.error('Error saving to localStorage:', error);
      }
    }
  
    /**
     * Get data from localStorage with a specific key
     */
    static get<T>(key: string, defaultValue: T): T {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
      } catch (error) {
        console.error('Error retrieving from localStorage:', error);
        return defaultValue;
      }
    }
  
    /**
     * Remove item from localStorage with a specific key
     */
    static remove(key: string): void {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.error('Error removing from localStorage:', error);
      }
    }
  
    /**
     * Check if a key exists in localStorage
     */
    static hasKey(key: string): boolean {
      return !!localStorage.getItem(key);
    }
  }
  