export interface Usuario {
  name: {
    first: string
    last: string
  }
  dob: {
    age: number
  }
  email: string
  phone: string
  location: {
    city: string
    country: string
  }
  picture: {
    large: string
  }
}