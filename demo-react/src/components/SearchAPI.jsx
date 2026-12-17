import { useEffect } from 'react';

export default function SearchAPI({ text, setSuggestion, limit = 5 }) {
    useEffect(() => {
        if (text.trim() === '') {
            setSuggestion([]);
            return;
        }

        const timer = setTimeout(async () => {
            try {
                const response = await fetch(
                    `https://dummyjson.com/products/search?q=${encodeURIComponent(text)}&limit=${limit}`
                );
                const data = await response.json();
                setSuggestion(data.products || []);
            } catch (error) {
                console.error('Error:', error);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [text, limit, setSuggestion]);

    return null;
}