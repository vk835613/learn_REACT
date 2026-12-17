export async function getIpLocation(query = '') {
  const target = query.trim();
  const isDomain = /[a-zA-Z]/.test(target) && !target.includes(':');

  let ipList = [target];
  let resolvedIps = [];

  if (isDomain) {
    const cleanDomain = target.replace(/^https?:\/\//, '').split('/')[0];

    const dnsUrl = new URL('https://dns.google/resolve');
    dnsUrl.searchParams.set('name', cleanDomain);
    dnsUrl.searchParams.set('type', 'A');

    let dnsResponse = await fetch(dnsUrl);
    let dnsData = await dnsResponse.json();
    let ipRecords = dnsData.Answer?.filter((ans) => ans.type === 1) || [];

    if (ipRecords.length === 0) {
      dnsUrl.searchParams.set('type', 'AAAA');
      dnsResponse = await fetch(dnsUrl);
      dnsData = await dnsResponse.json();
      ipRecords = dnsData.Answer?.filter((ans) => ans.type === 28) || [];
    }

    if (ipRecords.length === 0) {
      throw new Error('Could not resolve domain name');
    }

    ipList = ipRecords.map((record) => record.data);
    resolvedIps = ipList;
  }

  const cache = {};
  let firstDetail = null;

  for (const ip of ipList) {
    const apiUrl = new URL('https://ipwho.is');
    if (ip) {
      apiUrl.pathname = '/' + encodeURIComponent(ip);
    }

    const response = await fetch(apiUrl);
    const data = await response.json();

    if (!data.success) {
      throw new Error(data.message || 'Invalid IP address or domain');
    }

    const detail = {
      ip: data.ip,
      location: `${data.city}, ${data.region_code} ${data.postal || ''}`.trim(),
      timezone: data.timezone?.utc ? `UTC ${data.timezone.utc}` : 'N/A',
      isp: data.connection?.isp || data.connection?.org || 'N/A',
      lat: data.latitude,
      lng: data.longitude,
    };

    cache[detail.ip] = detail;
    if (!firstDetail) {
      firstDetail = detail;
    }
  }

  return {
    cache,
    initialData: {
      ...firstDetail,
      resolvedIps,
    },
  };
}
