import TripCard from "../TripCard/TripCard";

function TripList({ trips, onTagClick, onCopyLink }) {
  return (
    <section className="mx-auto max-w-container px-4 pb-12">
      {trips.map((trip) => (
        <TripCard
          key={trip.url}
          trip={trip}
          onTagClick={onTagClick}
          onCopyLink={onCopyLink}
        />
      ))}
    </section>
  );
}

export default TripList;
