import { z } from 'zod';

export const isbnParam = z.object({ isbn: z.string().min(10) });

export type OpenLibraryBook = {
  title?: string;
  key?: string;
  authors?: { key: string }[];
  number_of_pages?: number;
  publish_date?: string;
  publishers?: string[];
  description?: string | { value?: string };
};

export async function fetchOpenLibraryByISBN(isbnRaw: string) {
  const isbn = isbnRaw.replace(/[^0-9X]/g, '');
  const res = await fetch(`https://openlibrary.org/isbn/${isbn}.json`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as OpenLibraryBook;
  let description: string | undefined;
  if (typeof data.description === 'string') description = data.description;
  if (typeof data.description === 'object') description = data.description?.value;
  return {
    title: data.title ?? '',
    openlibraryKey: data.key ?? '',
    description: description ?? '',
  };
}