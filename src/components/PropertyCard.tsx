import { useState } from 'react';
import type { Property } from '../data/mockData';
import { agents } from '../data/mockData';

interface PropertyCardProps {
  property: Property;
  onView: (id: string) => void;
  layout?: 'grid' | 'list';
}

export default function PropertyCard({ property, onView, layout = 'grid' }: PropertyCardProps) {
  const [saved, setSaved] = useState(false);
  const [imgIdx] = useState(0);
  const agent = agents.find(a => a.id === property.agentId);

  const badge = property.isNew
    ? { label: 'New listing', bg: '#1A3D2B', color: 'white' }
    : property.isReduced
    ? { label: 'Price reduced', bg: '#C4714A', color: 'white' }
    : property.isRental
    ? { label: 'To rent', bg: '#2C5F8A', color: 'white' }
    : { label: 'For sale', bg: '#1A3D2B', color: 'white' };

  if (layout === 'list') {
    return (
      <article
        className="flex bg-white rounded-[10px] overflow-hidden border border-[#D6D0C6] hover:border-[#8FA897] transition-all cursor-pointer group"
        style={{ boxShadow: '0 1px 6px rgba(26,45,32,0.05)' }}
        onClick={() => onView(property.id)}
      >
        <div className="relative flex-shrink-0 w-64 bg-[#EAE5DC]">
          <img
            src={property.images[imgIdx]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            style={{ minHeight: '180px' }}
          />
          <span className="absolute top-3 left-3 px-2 py-0.5 text-xs font-medium rounded-[4px]" style={{ background: badge.bg, color: badge.color }}>
            {badge.label}
          </span>
          {property.isVerified && (
            <span className="absolute bottom-3 left-3 flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-[4px]" style={{ background: 'rgba(26,61,43,0.85)', color: 'white' }}>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              Verified
            </span>
          )}
        </div>
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4 mb-1">
              <p className="text-xl font-bold" style={{ color: '#1A3D2B' }}>{property.priceDisplay}</p>
              <button
                onClick={e => { e.stopPropagation(); setSaved(!saved); }}
                className="p-1.5 rounded-full transition-colors flex-shrink-0"
                style={{ color: saved ? '#C4714A' : '#9B9389' }}
              >
                <svg className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
            <h3 className="font-semibold text-sm leading-tight mb-1 line-clamp-2" style={{ color: '#1A2820' }}>{property.title}</h3>
            <p className="text-xs mb-3" style={{ color: '#6B7B6E' }}>{property.suburb}, {property.city}, {property.province}</p>
            <div className="flex flex-wrap gap-3 text-xs" style={{ color: '#4A5D52' }}>
              {property.bedrooms > 0 && <span className="flex items-center gap-1"><span>🛏</span>{property.bedrooms} bed</span>}
              {property.bathrooms > 0 && <span className="flex items-center gap-1"><span>🚿</span>{property.bathrooms} bath</span>}
              {property.garages > 0 && <span className="flex items-center gap-1"><span>🚗</span>{property.garages} garage</span>}
              <span className="flex items-center gap-1"><span>📐</span>{property.floorSize}m²</span>
              {property.erfSize && <span className="flex items-center gap-1"><span>🌿</span>{property.erfSize.toLocaleString()}m² erf</span>}
            </div>
          </div>
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#EAE5DC]">
            <div className="flex items-center gap-2">
              {agent && (
                <img src={agent.photo} alt={agent.name} className="w-7 h-7 rounded-full object-cover" />
              )}
              <div>
                <p className="text-xs font-medium" style={{ color: '#1A2820' }}>{agent?.name}</p>
                <p className="text-xs" style={{ color: '#9B9389' }}>{agent?.agencyName}</p>
              </div>
            </div>
            <p className="text-xs" style={{ color: '#9B9389' }}>
              {new Date(property.dateAdded).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })}
            </p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="bg-white rounded-[10px] overflow-hidden border border-[#D6D0C6] hover:border-[#8FA897] hover:-translate-y-0.5 transition-all cursor-pointer group"
      style={{ boxShadow: '0 1px 6px rgba(26,45,32,0.05)' }}
      onClick={() => onView(property.id)}
    >
      <div className="relative bg-[#EAE5DC] overflow-hidden" style={{ height: '220px' }}>
        <img
          src={property.images[imgIdx]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 px-2 py-0.5 text-xs font-medium rounded-[4px]" style={{ background: badge.bg, color: badge.color }}>
          {badge.label}
        </span>
        <div className="absolute top-3 right-3 flex gap-1.5">
          <button
            onClick={e => { e.stopPropagation(); setSaved(!saved); }}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
            style={{ background: 'rgba(255,255,255,0.9)', color: saved ? '#C4714A' : '#6B7B6E' }}
          >
            <svg className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
        <div className="absolute bottom-3 left-3 flex gap-1.5">
          <span className="px-2 py-0.5 rounded-[4px] text-xs" style={{ background: 'rgba(0,0,0,0.55)', color: 'white' }}>
            📷 {property.images.length}
          </span>
          {property.isVerified && (
            <span className="flex items-center gap-1 px-2 py-0.5 text-xs rounded-[4px]" style={{ background: 'rgba(26,61,43,0.85)', color: 'white' }}>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              Verified
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        <p className="text-lg font-bold mb-0.5" style={{ color: '#1A3D2B' }}>{property.priceDisplay}</p>
        <h3 className="font-medium text-sm leading-snug mb-1 line-clamp-2" style={{ color: '#1A2820' }}>{property.title}</h3>
        <p className="text-xs mb-3" style={{ color: '#6B7B6E' }}>{property.suburb}, {property.city}</p>
        <div className="flex gap-3 text-xs border-t border-[#F0EDE6] pt-3" style={{ color: '#4A5D52' }}>
          {property.bedrooms > 0 && <span>{property.bedrooms} bed</span>}
          {property.bathrooms > 0 && <span>{property.bathrooms} bath</span>}
          {property.garages > 0 && <span>{property.garages} garage</span>}
          <span>{property.floorSize}m²</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1.5">
            {agent && <img src={agent.photo} alt={agent.name} className="w-6 h-6 rounded-full object-cover" />}
            <span className="text-xs" style={{ color: '#9B9389' }}>{agent?.agencyName}</span>
          </div>
          <span className="text-xs" style={{ color: '#9B9389' }}>
            {new Date(property.dateAdded).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}
          </span>
        </div>
      </div>
    </article>
  );
}
