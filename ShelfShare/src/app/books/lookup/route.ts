import { NextRequest, NextResponse } from 'next/server';
import { isbnParam, fetchOpenLibraryByISBN } from '@/lib/openlibrary';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const isbn = searchParams.get('isbn') ?? '';
  const parsed = isbnParam.safeParse({ isbn });
  if (!parsed.success) return NextResponse.json({ error: 'Invalid ISBN' }, { status: 400 });

  const data = await fetchOpenLibraryByISBN(isbn);
  return NextResponse.json({ data });