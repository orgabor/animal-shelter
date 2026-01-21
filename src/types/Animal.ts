export interface Animal {
  id: number
  name: string
  species: string
  breed: string
  age: string | number
  gender: string
  color: string
  intakeDate: string
  healthStatus: 'healthy' | 'under-treatment' | 'needs-checkup'
  notes: string
  vaccinated: boolean
  vaccines: string[]
  spayedNeutered: boolean
  photo?: string
}

export type NewAnimal = Omit<Animal, 'id'>
