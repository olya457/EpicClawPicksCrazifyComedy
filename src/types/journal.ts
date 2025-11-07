export type Folder = { id: string; name: string; icon: 'party' | 'cap'; jokesCount: number };
export type Joke = { id: string; folderId: string; title: string; body: string; createdAt: number };
