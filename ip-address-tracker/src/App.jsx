import { useState, useEffect } from 'react';
import Header from './components/Header';
import InfoCard from './components/InfoCard';
import MapDisplay from './components/MapDisplay';
import { getIpLocation } from './services/ipService';
import './App.css';

function App() {
  const [ipData, setIpData] = useState({
    ip: '',
    location: '',
    timezone: '',
    isp: '',
    lat: null,
    lng: null,
    resolvedIps: [],
  });
  const [cache, setCache] = useState({});
  const [error, setError] = useState('');

  const handleSearch = async (query = '') => {
    try {
      setError('');
      const result = await getIpLocation(query);
      setCache(result.cache);
      setIpData(result.initialData);
    } catch (err) {
      setError(err.message || 'Failed to fetch IP details.');
    }
  };

  const handleSelectIp = (selectedIp) => {
    const saved = cache[selectedIp];
    if (!saved) return;

    setIpData((prev) => ({
      ...saved,
      resolvedIps: prev.resolvedIps,
    }));
  };

  useEffect(() => {
    handleSearch();
    console.log("ipwho...");

  }, []);

  return (
    <main className="app-container">
      <Header onSearch={handleSearch} error={error} />
      <InfoCard ipData={ipData} onSelectIp={handleSelectIp} />
      <MapDisplay lat={ipData.lat} lng={ipData.lng} />
    </main>
  );
}

export default App;
