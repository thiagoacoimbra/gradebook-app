import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const offerings = await prisma.offering.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(offerings);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const { subjectId, instructorId, semester } = await req.json();
  if (!subjectId || !instructorId || !semester) {
    return NextResponse.json({ error: "subjectId, instructorId and semester are required" }, { status: 400 });
  }
  try {
    const offering = await prisma.offering.create({ data: { subjectId, instructorId, semester } });
    return NextResponse.json(offering, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
