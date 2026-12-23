export default function Architecture() {
  return (
    <div
      className="architecture"
      aria-label="HackSpace application request flow. The browser connects to Caddy over HTTPS. Caddy serves the React frontend and routes API and Socket.IO requests to NestJS. NestJS accesses PostgreSQL and private MinIO object storage."
    >
      <div className="architecture-header">
        <span className="architecture-name">System architecture</span>
        <span className="architecture-note">Core application flow</span>
      </div>
      <div className="architecture-flow">
        <div className="system-node client">
          <span>Client</span>
          <strong>Web browser</strong>
        </div>
        <div className="flow-line" aria-hidden="true"></div>
        <div className="system-node proxy">
          <span>HTTPS reverse proxy</span>
          <strong>Caddy</strong>
        </div>
        <div className="flow-branch" aria-hidden="true"></div>
        <div className="service-grid">
          <div className="system-node route-node">
            <span>SPA & assets</span>
            <strong>React + TypeScript</strong>
          </div>
          <div className="system-node route-node">
            <span>/api · /socket.io</span>
            <strong>NestJS</strong>
          </div>
        </div>
        <div className="flow-branch storage-branch" aria-hidden="true"></div>
        <div className="service-grid">
          <div className="system-node">
            <span>Database · TypeORM</span>
            <strong>PostgreSQL</strong>
          </div>
          <div className="system-node">
            <span>Private object storage</span>
            <strong>MinIO</strong>
          </div>
        </div>
        <div className="infra-line">Containerised with Docker Compose</div>
      </div>
    </div>
  );
}
