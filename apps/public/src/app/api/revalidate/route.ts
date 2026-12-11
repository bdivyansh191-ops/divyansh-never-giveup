import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATION_SECRET;
  const authHeader = req.headers.get('x-revalidation-secret');

  if (!secret || authHeader !== secret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  revalidatePath('/');
  revalidatePath('/about');
  revalidatePath('/work');
  revalidatePath('/certificates');
  revalidatePath('/menu');

  return NextResponse.json({ revalidated: true, timestamp: new Date().toISOString() });
}
