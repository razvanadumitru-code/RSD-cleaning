import React from 'react';
import { Star as StarIcon } from 'lucide-react';

function Star({ filled }) {
  return (
    <StarIcon
      className={filled ? 'h-4 w-4 text-amber-400 fill-current' : 'h-4 w-4 text-slate-200 fill-current'}
      aria-hidden="true"
    />
  );
}

function GoogleGLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.4c-.2 1.3-1.6 3.8-5.4 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.9 3.3 14.7 2.2 12 2.2 6.9 2.2 2.8 6.3 2.8 11.4S6.9 20.6 12 20.6c5.8 0 9.6-4 9.6-9.6 0-.6-.1-1-.2-1.5H12z"
      />
      <path
        fill="#34A853"
        d="M3.9 8.9l3.2 2.3c.8-2.3 3-4 4.9-4.5V2.2c-3.5.5-6.4 2.8-8.1 6.7z"
      />
      <path
        fill="#FBBC05"
        d="M12 20.6c2.6 0 4.8-.9 6.4-2.4l-3.1-2.4c-.9.6-2.1 1.1-3.3 1.1-2.6 0-4.7-1.7-5.5-4.1l-3.2 2.5c1.7 3.3 4.9 5.3 8.7 5.3z"
      />
      <path
        fill="#4285F4"
        d="M21.4 11c.1.5.2.9.2 1.5 0 5.6-3.8 9.6-9.6 9.6v-4.2c3.7 0 5.2-2.5 5.4-3.8H12V10.2h9.4z"
      />
    </svg>
  );
}

export default function ReviewCard({
  name,
  role,
  image,
  reviewText,
  rating,
  platformLogo = 'google',
}) {
  const safeRating = typeof rating === 'number' ? rating : 5;
  const fullStars = Math.max(0, Math.min(5, Math.round(safeRating)));

  return (
    <article className="h-full rounded-2xl border border-slate-100 bg-white shadow-sm p-7">
      <header className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="h-11 w-11 rounded-full object-cover"
          loading="lazy"
        />
        <div className="min-w-0">
          <div className="font-bold text-slate-900 font-sans truncate">{name}</div>
          <div className="text-sm text-slate-500 font-sans truncate">{role}</div>
        </div>
      </header>

      <p className="mt-5 text-slate-600 italic leading-relaxed font-sans">
        {reviewText}
      </p>

      <footer className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" aria-label={`${safeRating} out of 5`}>
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} filled={i <= fullStars} />
            ))}
          </div>
          <div className="text-sm font-semibold text-slate-700 font-sans">
            {safeRating.toFixed(1)}/5.0
          </div>
        </div>

        {platformLogo === 'google' && <GoogleGLogo />}
      </footer>
    </article>
  );
}
