import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      message: 'Service is healthy',
      timestamp: new Date().toISOString(),
      environment:
        process.env.APP_ENV ||
        process.env.NODE_ENV ||
        'unknown',
    },
    { status: 200 },
  );
}
