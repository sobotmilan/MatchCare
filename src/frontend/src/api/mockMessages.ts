export type Message = {
  id: string
  name: string
  text: string
  time?: string
  unread: boolean
  verified?: boolean
  avatar: string
}

export const mockMessages: Message[] = [
  { id: '1', name: 'Marko Marković', text: 'Lorem ipsum.', time: '7 min', unread: true, avatar: 'https://i.pravatar.cc/100?img=12' },
  { id: '2', name: 'Luka Petrović', text: 'Lorem...', time: '10 min', unread: true, avatar: 'https://i.pravatar.cc/100?img=15' },
  { id: '3', name: 'Stefan Jovanović', text: 'lorem...', unread: false, avatar: 'https://i.pravatar.cc/100?img=33' },
  { id: '4', name: 'Lena Savić', text: 'Lorem...', unread: false, avatar: 'https://i.pravatar.cc/100?img=47' },
  { id: '5', name: 'Milica Zec', text: 'Lorem ipsum...', unread: true, verified: true, avatar: 'https://i.pravatar.cc/100?img=5' },
  { id: '6', name: 'Dušan Milošević', text: 'Lorem...', unread: false, avatar: 'https://i.pravatar.cc/100?img=60' },
  { id: '7', name: 'Petar Petrović', text: 'lorem...', unread: false, avatar: 'https://i.pravatar.cc/100?img=68' },
]