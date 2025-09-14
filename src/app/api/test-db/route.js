import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Blog from '@/models/blogModel';

export async function GET() {
  try {
    await connectToDatabase();
    
    // Test database connection by counting blogs
    const count = await Blog.countDocuments();
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database connection successful',
      blogCount: count
    });
  } catch (error) {
    console.error('Database test error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}