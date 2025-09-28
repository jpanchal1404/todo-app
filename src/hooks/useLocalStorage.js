import { useState } from "react";

export const useLocalStorage = (key, initialValue) => {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const items = localStorage.getItem(key);
            return items ? JSON.parse(items) : initialValue;
        } catch (error) {
            console.log("Error reading localStorage", error);
            return initialValue;
        }
    });

    const setValue = (value) => {
        try {
            setStoredValue(value);
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.log("Error setting localStorage", error);
        }
    };

    return [storedValue, setValue];
};
