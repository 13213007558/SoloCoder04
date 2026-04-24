export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  location: string
  capacity: number
  registeredCount: number
  image: string
  category: string
  price: number
  organizer: string
  contactPhone: string
  contactEmail: string
  deadline: string
  details: string
}

export interface Registration {
  id: string
  eventId: string
  eventTitle: string
  eventDate: string
  eventTime: string
  eventLocation: string
  name: string
  phone: string
  email: string
  company?: string
  position?: string
  numberOfPeople: number
  specialRequirements?: string
  registeredAt: string
  status: 'pending' | 'confirmed' | 'cancelled'
}

export interface RegistrationFormData {
  name: string
  phone: string
  email: string
  company?: string
  position?: string
  numberOfPeople: number
  specialRequirements?: string
}
