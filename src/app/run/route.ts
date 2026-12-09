import { NextResponse } from 'next/server';
import { runGeospatialDemo } from '@/geospatial/agent';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    result: runGeospatialDemo(),
  });
}
