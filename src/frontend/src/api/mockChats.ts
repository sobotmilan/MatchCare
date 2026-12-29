export type ChatMessage = {
  id: string;
  fromMe: boolean;
  text: string;
  time: string;
};

// ključ je id druge osobe (isti kao id profila)
const chats: Record<string, ChatMessage[]> = {
  "3": [
    { id: "1", fromMe: false, text: "Dobar dan! Da li vam odgovara termin u ponedjeljak?", time: "09:12" },
    { id: "2", fromMe: true, text: "Dobar dan, odgovara. U koliko sati?", time: "09:15" },
    { id: "3", fromMe: false, text: "Može u 8:00, ispred škole.", time: "09:16" },
  ],
};

export function getMessages(userId: string): ChatMessage[] {
  return chats[userId] ?? [];
}

export function sendMessage(userId: string, text: string) {
  const now = new Date();
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const message: ChatMessage = {
    id: String(Date.now()),
    fromMe: true,
    text,
    time,
  };
  chats[userId] = [...getMessages(userId), message];
}