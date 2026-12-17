import { useEffect } from 'react';

export default function DemoAPI({
  products,
  setProducts,
  setTotal,
  searchQuery,
  skip,
  limit = 6,
}) {
  useEffect(() => {
    if (products.length > skip) {
      return;
    }

    const fetchData = async () => {
      try {

        console.log("API hit..");
        const domain = 'https://dummyjson.com';
        const path = searchQuery !== '' ? '/products/search' : '/products';


        const params = new URLSearchParams({
          limit: limit,
          skip: skip,
          select: 'title,price,thumbnail',
        });

        if (searchQuery !== '') {
          params.append('q', searchQuery);
        }

        const fullUrl = domain + path + '?' + params.toString();
        const response = await fetch(fullUrl);
        const data = await response.json();

        setProducts((preItems) => {
          return [...preItems, ...(data.products || [])];
        });
        setTotal(data.total || 0);
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchData();
  }, [searchQuery, skip, limit, setProducts, setTotal]);

  return null;
}