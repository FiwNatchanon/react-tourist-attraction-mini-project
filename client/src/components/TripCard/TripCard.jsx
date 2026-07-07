const MAX_DESCRIPTION_LENGTH = 100;

function truncateDescription(text, maxLength) {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength);
}

function TripCard({ trip, onTagClick, onCopyLink }) {
  const truncatedDescription = truncateDescription(
    trip.description,
    MAX_DESCRIPTION_LENGTH
  );

  const thumbnailPhotos = trip.photos.slice(1, 4);

  return (
    <article className="relative flex flex-col gap-4 border-b border-[#eeeeee] py-6 last:border-b-0 md:flex-row md:gap-6">
      <div className="w-full shrink-0 md:w-[280px]">
        <img
          className="aspect-[4/3] w-full rounded-xl object-cover"
          src={trip.photos[0]}
          alt={trip.title}
        />
      </div>

      <div className="min-w-0 flex-1 pr-0 md:pr-12">
        <h2 className="mb-3 pr-12 text-xl font-bold leading-snug md:pr-0 md:text-2xl">
          <a
            href={trip.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black no-underline hover:text-primary"
          >
            {trip.title}
          </a>
        </h2>

        <p className="mb-3 text-[0.95rem] leading-relaxed text-[#666666]">
          {truncatedDescription}
          {trip.description.length > MAX_DESCRIPTION_LENGTH && "..."}{" "}
          <a
            href={trip.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline"
          >
            อ่านต่อ
          </a>
        </p>

        <div className="mb-4 flex flex-wrap items-center gap-1 text-sm text-[#888888]">
          <span className="mr-1">หมวด</span>
          {trip.tags.map((tag) => (
            <button
              key={tag}
              type="button"
              className="border-0 bg-transparent p-0 text-inherit underline hover:text-primary"
              onClick={() => onTagClick?.(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {thumbnailPhotos.map((photo, index) => (
            <img
              key={photo}
              className="h-20 w-20 rounded-lg object-cover"
              src={photo}
              alt={`${trip.title} รูปที่ ${index + 2}`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="absolute bottom-6 right-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-0 bg-primary hover:bg-primary-dark md:bottom-auto md:top-6"
        aria-label="คัดลอกลิงก์"
        onClick={() => onCopyLink?.(trip.url)}
      >
        <svg
          className="h-[18px] w-[18px] text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      </button>
    </article>
  );
}

export default TripCard;
