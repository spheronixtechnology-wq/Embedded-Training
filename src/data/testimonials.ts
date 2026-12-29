export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  rating: number;
  feedback: string;
  course: string;
  completionDate: string;
  initials: string;
  avatarBg: string;
  featured: boolean;
}

// Intentionally empty until approved, genuine student feedback is added.
// No fictional or fabricated testimonials are displayed on the site.
export const TESTIMONIALS: Testimonial[] = [];
