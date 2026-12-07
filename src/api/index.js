import services from "../data/services";
import gallery from "../data/gallery";
import reviews from "../data/reviews";

// Get all services
export async function getServices() {
  return services;
}

// Get service by ID
export async function getServiceById(id) {
  return (
    services.find(
      (service) => String(service.id) === String(id)
    ) || null
  );
}

// Get all gallery images
export async function getGallery() {
  return gallery;
}

// Get all customer reviews
export async function getReviews() {
  return reviews;
}

// Create a demo booking
export async function createBooking(data) {
  const booking = {
    ...data,
    id: `BOOK-${Date.now()}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  return {
    success: true,
    message: "Demo booking created successfully!",
    booking,
    bookingId: booking.id,
  };
}