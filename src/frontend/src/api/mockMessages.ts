export type Message = {
  id: string 
  text: string
  time: string
  unread?: boolean
}

export const mockMessages: Message[] = [
  { id: '3', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', time: '10:24', unread: true },
]