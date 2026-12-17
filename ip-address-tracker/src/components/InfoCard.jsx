
function InfoCard({ ipData, onSelectIp }) {
  const hasMultipleIps = ipData.resolvedIps?.length > 1;

  return (
    <section className="info-card">
      <div className="info-item">
        <span className="info-label">IP ADDRESS</span>
        {hasMultipleIps ? (
          <select
            className="info-value ip-select"
            value={ipData.ip}
            onChange={(e) => onSelectIp(e.target.value)}
            aria-label="Select resolved IP address"
          >
            {ipData.resolvedIps.map((ip) => (
              <option key={ip} value={ip}>
                {ip}
              </option>
            ))}
          </select>
        ) : (
          <p className="info-value">{ipData.ip}</p>
        )}
      </div>

      <div className="info-item">
        <span className="info-label">LOCATION</span>
        <p className="info-value">{ipData.location}</p>
      </div>

      <div className="info-item">
        <span className="info-label">TIMEZONE</span>
        <p className="info-value">{ipData.timezone}</p>
      </div>

      <div className="info-item">
        <span className="info-label">ISP</span>
        <p className="info-value">{ipData.isp}</p>
      </div>
    </section>
  );
}

export default InfoCard;
