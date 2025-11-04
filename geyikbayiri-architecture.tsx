import React, { useState } from 'react';
import { Database, Server, Globe, Smartphone, Map, Users, Shield, Zap, Cloud, Code } from 'lucide-react';

const GeyikbayiriArchitecture = () => {
  const [activeLayer, setActiveLayer] = useState('all');

  const layers = {
    presentation: {
      name: 'Presentation Layer',
      color: 'bg-blue-500',
      items: [
        { icon: Globe, name: 'Web App (React/Next.js)', details: 'SSR for SEO, i18n (RU/TR/EN)' },
        { icon: Smartphone, name: 'PWA/Mobile', details: 'Offline maps, push notifications' },
        { icon: Code, name: 'Admin Panel', details: 'Content management, moderation' }
      ]
    },
    application: {
      name: 'Application Layer',
      color: 'bg-green-500',
      items: [
        { icon: Server, name: 'API Gateway', details: 'REST/GraphQL, rate limiting, auth' },
        { icon: Zap, name: 'Microservices', details: 'Sectors, Routes, Lodging, Instructors, Events' },
        { icon: Map, name: 'Map Service', details: 'Geospatial queries, filtering, layers' },
        { icon: Users, name: 'Community Service', details: 'Partner search, marketplace, events' }
      ]
    },
    data: {
      name: 'Data Layer',
      color: 'bg-purple-500',
      items: [
        { icon: Database, name: 'PostgreSQL + PostGIS', details: 'Main DB with spatial extensions' },
        { icon: Database, name: 'Redis Cache', details: 'Session, weather, frequently accessed data' },
        { icon: Cloud, name: 'Object Storage', details: 'Images, topos, documents (S3/CDN)' },
        { icon: Shield, name: 'Backup & Analytics', details: 'Daily backups, usage tracking' }
      ]
    }
  };

  const integrations = [
    { name: 'External APIs', items: ['Weather API', 'theCrag/27Crags', 'Payment (Stripe)', 'Maps (Mapbox/Leaflet)'] },
    { name: 'Communication', items: ['Email (SendGrid)', 'SMS (Twilio)', 'WhatsApp/Telegram Bot'] },
    { name: 'Monitoring', items: ['Error tracking (Sentry)', 'Analytics (Plausible)', 'Uptime monitoring'] }
  ];

  const dataModel = [
    { entity: 'Sector', fields: 'id, name, location (geometry), description, exposure, access_status, approach_time' },
    { entity: 'Route', fields: 'id, sector_id, name, grade, type, length, bolts, description' },
    { entity: 'Lodging', fields: 'id, name, type, location, amenities[], price_range, contact, availability' },
    { entity: 'Instructor', fields: 'id, name, languages[], certifications[], specialization[], rates, schedule' },
    { entity: 'Event', fields: 'id, type, date, location, description, organizer' },
    { entity: 'User', fields: 'id, email, role, preferences, language' },
    { entity: 'AccessNotice', fields: 'id, sector_id, status, date_from, date_to, reason' }
  ];

  const FilterButton = ({ label, value }) => (
    <button
      onClick={() => setActiveLayer(value)}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        activeLayer === value
          ? 'bg-orange-500 text-white'
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gray-50">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Geyikbayırı Climbing Portal</h1>
        <p className="text-gray-600 mb-4">Software Architecture Overview</p>
        
        <div className="flex gap-2 flex-wrap">
          <FilterButton label="All Layers" value="all" />
          <FilterButton label="Presentation" value="presentation" />
          <FilterButton label="Application" value="application" />
          <FilterButton label="Data" value="data" />
        </div>
      </div>

      {/* Architecture Layers */}
      <div className="space-y-4 mb-8">
        {Object.entries(layers).map(([key, layer]) => (
          (activeLayer === 'all' || activeLayer === key) && (
            <div key={key} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-8 rounded ${layer.color}`}></div>
                <h2 className="text-xl font-bold text-gray-800">{layer.name}</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {layer.items.map((item, idx) => (
                  <div key={idx} className="flex gap-3 p-4 bg-gray-50 rounded-lg">
                    <item.icon className="w-6 h-6 text-orange-500 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{item.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}
      </div>

      {/* Integrations & External Services */}
      {activeLayer === 'all' && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">External Integrations</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {integrations.map((group, idx) => (
              <div key={idx}>
                <h3 className="font-semibold text-gray-900 mb-2">{group.name}</h3>
                <ul className="space-y-1">
                  {group.items.map((item, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Data Model */}
      {activeLayer === 'all' && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Core Data Entities</h2>
          <div className="space-y-3">
            {dataModel.map((entity, idx) => (
              <div key={idx} className="p-3 bg-purple-50 rounded border-l-4 border-purple-500">
                <h3 className="font-semibold text-purple-900">{entity.entity}</h3>
                <p className="text-sm text-gray-600 mt-1 font-mono">{entity.fields}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tech Stack Recommendations */}
      <div className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-md p-6 text-white">
        <h2 className="text-xl font-bold mb-4">Recommended Tech Stack</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">MVP Stack (Budget-Friendly)</h3>
            <ul className="space-y-1 text-sm">
              <li>• Frontend: Next.js + Tailwind CSS</li>
              <li>• Backend: Node.js/Express or Python/FastAPI</li>
              <li>• Database: PostgreSQL + PostGIS (Supabase)</li>
              <li>• Hosting: Vercel + DigitalOcean/Railway</li>
              <li>• Maps: Leaflet + OpenStreetMap</li>
              <li>• Cost: ~$50-150/month</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Scale-Ready Stack</h3>
            <ul className="space-y-1 text-sm">
              <li>• Frontend: Next.js + React Query</li>
              <li>• Backend: NestJS or Go microservices</li>
              <li>• Database: AWS RDS PostgreSQL + ElastiCache</li>
              <li>• Hosting: AWS/GCP with CDN</li>
              <li>• Maps: Mapbox with custom styling</li>
              <li>• Cost: ~$200-500/month</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Development Phases */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Development Roadmap</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-green-500 pl-4">
            <h3 className="font-semibold text-gray-900">Phase 1: MVP (2-3 months)</h3>
            <p className="text-sm text-gray-600 mt-1">
              Core pages, 15-20 sectors catalog, lodging listings, basic map, instructor profiles, static content (weather, safety, transport)
            </p>
          </div>
          <div className="border-l-4 border-blue-500 pl-4">
            <h3 className="font-semibold text-gray-900">Phase 2: Community (1-2 months)</h3>
            <p className="text-sm text-gray-600 mt-1">
              Partner search, marketplace, event calendar, user accounts, booking requests, reviews
            </p>
          </div>
          <div className="border-l-4 border-purple-500 pl-4">
            <h3 className="font-semibold text-gray-900">Phase 3: Advanced (2-3 months)</h3>
            <p className="text-sm text-gray-600 mt-1">
              PWA with offline mode, route import from theCrag/27Crags, real-time access notifications, advanced filtering, analytics dashboard
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeyikbayiriArchitecture;