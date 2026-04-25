import { mockEvents, mockRegistrations } from './mockData'
import type { Event, Registration, RegistrationFormData } from '../types'

let eventsData = [...mockEvents]
let registrationsData = [...mockRegistrations]

export const eventService = {
  getAllEvents: (): Event[] => {
    return eventsData
  },
  
  getEventById: (id: string): Event | undefined => {
    return eventsData.find(event => event.id === id)
  },
  
  searchEvents: (keyword: string): Event[] => {
    if (!keyword.trim()) return eventsData
    const lowerKeyword = keyword.toLowerCase()
    return eventsData.filter(
      event =>
        event.title.toLowerCase().includes(lowerKeyword) ||
        event.description.toLowerCase().includes(lowerKeyword) ||
        event.category.toLowerCase().includes(lowerKeyword)
    )
  },
  
  filterEventsByCategory: (category: string): Event[] => {
    if (!category) return eventsData
    return eventsData.filter(event => event.category === category)
  },
}

export const registrationService = {
  getAllRegistrations: (): Registration[] => {
    return registrationsData
  },
  
  getRegistrationById: (id: string): Registration | undefined => {
    return registrationsData.find(registration => registration.id === id)
  },
  
  getRegistrationsByEventId: (eventId: string): Registration[] => {
    return registrationsData.filter(registration => registration.eventId === eventId)
  },
  
  createRegistration: (
    eventId: string,
    formData: RegistrationFormData
  ): Registration | null => {
    const event = eventService.getEventById(eventId)
    if (!event) return null
    
    const existingRegistrations = registrationService.getRegistrationsByEventId(eventId)
    const totalRegistered = existingRegistrations.reduce(
      (sum, reg) => sum + reg.numberOfPeople,
      0
    )
    
    if (totalRegistered + formData.numberOfPeople > event.capacity) {
      return null
    }
    
    const newRegistration: Registration = {
      id: Date.now().toString(),
      eventId,
      eventTitle: event.title,
      eventDate: event.date,
      eventTime: event.time,
      eventLocation: event.location,
      ...formData,
      registeredAt: new Date().toISOString(),
      status: 'confirmed',
    }
    
    registrationsData.push(newRegistration)
    
    const eventIndex = eventsData.findIndex(e => e.id === eventId)
    if (eventIndex !== -1) {
      eventsData[eventIndex] = {
        ...eventsData[eventIndex],
        registeredCount: eventsData[eventIndex].registeredCount + formData.numberOfPeople,
      }
    }
    
    return newRegistration
  },
  
  cancelRegistration: (id: string): boolean => {
    const registrationIndex = registrationsData.findIndex(reg => reg.id === id)
    if (registrationIndex === -1) return false
    
    const registration = registrationsData[registrationIndex]
    registrationsData[registrationIndex] = {
      ...registration,
      status: 'cancelled',
    }
    
    const eventIndex = eventsData.findIndex(e => e.id === registration.eventId)
    if (eventIndex !== -1) {
      eventsData[eventIndex] = {
        ...eventsData[eventIndex],
        registeredCount: Math.max(
          0,
          eventsData[eventIndex].registeredCount - registration.numberOfPeople
        ),
      }
    }
    
    return true
  },

  confirmRegistration: (id: string): boolean => {
    const registrationIndex = registrationsData.findIndex(reg => reg.id === id)
    if (registrationIndex === -1) return false
    
    const registration = registrationsData[registrationIndex]
    if (registration.status !== 'pending') return false
    
    registrationsData[registrationIndex] = {
      ...registration,
      status: 'confirmed',
    }
    
    return true
  },
}

export { mockEvents, mockRegistrations }
