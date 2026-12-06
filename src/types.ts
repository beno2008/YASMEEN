export type TimelineYear = {
  year: number
  title: string
  note: string
  friends?: string[]
  featured?: boolean
}

export type BirthdayMessage = {
  id: string
  name: string
  message: string | null
}
