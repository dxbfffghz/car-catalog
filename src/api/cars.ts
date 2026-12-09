import axios from 'axios'

const API_URL = 'http://127.0.0.1:8000/api/cars'

export interface Car {
  id: number
  brand: string
  model: string
  color: string
  year: number
  price: number
  owner_id: number | null
}

export const fetchCars = async (): Promise<Car[]> => {
  const response = await axios.get(API_URL + '/')
  return response.data
}

export const addCar = async (car: Omit<Car, 'id'>): Promise<Car> => {
  const response = await axios.post(API_URL + '/', car)
  return response.data
}

export const deleteCar = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`)
}
export const updateCar = async (id: number, car: Partial<Car>): Promise<Car> => {
  const response = await axios.patch(`${API_URL}/${id}`, car)
  return response.data
}