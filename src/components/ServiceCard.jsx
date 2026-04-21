import React from 'react';
import { Link } from 'react-router-dom';

export default function ServiceCard({ title, description, imageUrl, link, accentColor = '#7C3AED' }) {
  return (
    <Link
      to={link}
      className="group block w-full"
      style={{ ['--accent']: accentColor }}
    >
      <div className="w-full">
        <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-purple-50">
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="mt-5">
          <h3 className="text-xl font-bold text-gray-900 font-sans">
            {title}
          </h3>
          <p className="mt-2 text-sm font-light text-gray-600 leading-relaxed font-sans">
            {description}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold font-sans" style={{ color: 'var(--accent)' }}>
            Vezi detalii
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
