export interface Meme {
  id: string;
  type: 'image' | 'text';
  content: string;
  category: string;
  dateAdded: string;
}

export interface Channel {
  id: string;
  name: string;
  url: string;
  status: 'active' | 'inactive';
  avatarUrl?: string;
}

export const mockMemes: Meme[] = [
  {
    id: '1',
    type: 'image',
    content: 'https://picsum.photos/seed/meme1/600/800',
    category: 'Человек',
    dateAdded: '2026-03-01T10:00:00Z',
  },
  {
    id: '2',
    type: 'text',
    content: '— Доктор, я постоянно думаю, что я мотылек.\n— Вам нужен психиатр, а я терапевт.\n— Я знаю, но у вас свет горел.',
    category: 'Анекдот',
    dateAdded: '2026-03-02T12:30:00Z',
  },
  {
    id: '3',
    type: 'image',
    content: 'https://picsum.photos/seed/meme3/600/800',
    category: 'Машина',
    dateAdded: '2026-03-03T15:45:00Z',
  },
  {
    id: '4',
    type: 'image',
    content: 'https://picsum.photos/seed/meme4/800/600',
    category: 'Планета',
    dateAdded: '2026-03-04T09:15:00Z',
  },
  {
    id: '5',
    type: 'text',
    content: 'Когда джун случайно удалил прод, и тимлид смотрит на него в полной тишине.',
    category: 'IT',
    dateAdded: '2026-03-05T18:20:00Z',
  },
  {
    id: '6',
    type: 'image',
    content: 'https://picsum.photos/seed/meme6/600/600',
    category: 'Животные',
    dateAdded: '2026-03-06T08:00:00Z',
  },
];

export const mockChannels: Channel[] = [
  {
    id: '1',
    name: 'IT Юмор',
    url: 'https://t.me/it_humor',
    status: 'active',
    avatarUrl: 'https://picsum.photos/seed/chan1/100/100',
  },
  {
    id: '2',
    name: 'Мемы про котов',
    url: 'https://t.me/cat_memes',
    status: 'active',
    avatarUrl: 'https://picsum.photos/seed/chan2/100/100',
  },
  {
    id: '3',
    name: 'Странные картинки',
    url: 'https://t.me/weird_pics',
    status: 'inactive',
    avatarUrl: 'https://picsum.photos/seed/chan3/100/100',
  },
  {
    id: '4',
    name: 'Анекдоты категории Б',
    url: 'https://t.me/bad_jokes',
    status: 'active',
    avatarUrl: 'https://picsum.photos/seed/chan4/100/100',
  },
];
