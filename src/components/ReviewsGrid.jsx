import React from 'react';
import ReviewCard from './ReviewCard';

export default function ReviewsGrid({
  reviews,
  title = 'Clienti multumiti, Spatii impecabile',
}) {
  return (
    <section className="w-full bg-slate-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-12 md:py-24">
        <h2 className="text-2xl md:text-4xl font-bold text-slate-900 font-sans text-center">
          {title}
        </h2>

        <div className="mt-10 md:mt-14">
          <div className="hidden lg:grid grid-cols-3 gap-10">
            {reviews.map((review) => (
              <ReviewCard
                key={`${review.name}-${review.role}`}
                name={review.name}
                role={review.role}
                image={review.image}
                reviewText={review.reviewText}
                rating={review.rating}
                platformLogo={review.platformLogo}
              />
            ))}
          </div>

          <div className="lg:hidden">
            <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {reviews.map((review) => (
                <div
                  key={`${review.name}-${review.role}`}
                  className="min-w-[88%] sm:min-w-[70%] md:min-w-[50%] snap-start"
                >
                  <ReviewCard
                    name={review.name}
                    role={review.role}
                    image={review.image}
                    reviewText={review.reviewText}
                    rating={review.rating}
                    platformLogo={review.platformLogo}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
