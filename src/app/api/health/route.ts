import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongoose';

export async function GET() {
  try {
    await connectToDatabase();
    const state = mongoose.connection.readyState;
    
    return NextResponse.json({ 
      status: 'healthy',
      database: 'mongodb',
      connectionState: state,
    });
  } catch (error) {
    console.error('Health check error:', error);
    return NextResponse.json({ 
      status: 'error', 
      error: String(error) 
    }, { status: 500 });
  }
}
