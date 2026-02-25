/**
 * Test script for syllabus upload with OCR functionality
 * Tests PDF, image, and text-based syllabus uploads
 */

const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';

// Mock user session token (you would need actual auth for real testing)
// For now, we'll focus on the endpoint structure

async function testSyllabusUpload() {
  console.log('========================================');
  console.log('Testing Syllabus Upload with OCR');
  console.log('========================================\n');

  try {
    // Test 1: Basic text-based syllabus upload
    console.log('Test 1: Text-based syllabus upload');
    console.log('-'.repeat(40));
    
    const testSyllabusText = `
      Unit 1: Introduction to Python
      - Python basics
      - Data types
      - Variables
      
      Unit 2: Control Structures
      - If/else statements
      - Loops (for, while)
      - Functions
      
      Unit 3: Object-Oriented Programming
      - Classes and objects
      - Inheritance
      - Polymorphism
      
      Unit 4: Advanced Topics
      - Decorators
      - Generators
      - Context managers
    `;

    const formData = new FormData();
    formData.append('institution', 'Test University');
    formData.append('courseCode', 'CS101');
    formData.append('semester', 'Fall 2024');
    formData.append('syllabus', testSyllabusText);

    console.log('Sending text syllabus request...');
    const response = await fetch(`${BASE_URL}/api/syllabus/upload`, {
      method: 'POST',
      headers: {
        'Cookie': 'next-auth.session-token=test-token', // This would be actual session in real test
      },
      body: formData,
    });

    console.log('Response status:', response.status);
    
    if (response.ok) {
      const data = await response.json();
      console.log('✓ Request successful');
      console.log('  Extracted topics:', data.topics?.length || 0);
      console.log('  Videos found for topics:', data.videoList?.length || 0);
      console.log('  Coverage percentage:', data.coverageStats?.coveragePercentage || 0, '%');
      console.log('  Topics:', data.topics?.slice(0, 3)?.join(', ') + (data.topics?.length > 3 ? '...' : ''));
    } else {
      console.log('✗ Request failed');
      const error = await response.text();
      console.log('  Error:', error.substring(0, 200));
    }

  } catch (error) {
    console.error('Test error:', error.message);
  }

  console.log('\n' + '='.repeat(40));
  console.log('Notes for OCR Testing:');
  console.log('='.repeat(40));
  console.log(`
1. Image OCR Testing:
   - To test image OCR, upload PNG/JPEG files containing syllabus text
   - Tesseract.js will extract text from images automatically
   - Supported formats: PNG, JPEG, JPG
   
2. PDF Testing:
   - PDF text extraction uses pdf-parse library
   - Works with text-based PDFs
   - Image-based PDFs won't work (would need OCR for each page)
   
3. DOCX Testing:
   - Word documents use mammoth library
   - Extracts text from .docx files
   - Text formatting is preserved
   
4. Topic Extraction:
   - Looks for "Unit X:", "Module X:", "Week X:", "Chapter X:" patterns
   - Falls back to keyword matching (introduction, foundations, etc.)
   - Can extract up to 50 topics from single document
   
5. Video Playlist Generation:
   - For each extracted topic, searches YouTube
   - Generates multiple search queries per topic
   - Returns top 3 videos per topic
   - Includes coverage statistics
   
6. Expected Response Format:
   {
     "playlistId": "string",
     "topics": ["topic1", "topic2", ...],
     "videoList": [
       {
         "topic": "topic1",
         "videos": [
           {
             "videoId": "...",
             "title": "...",
             "channelTitle": "...",
             "thumbnail": "..."
           }
         ]
       }
     ],
     "coverageStats": {
       "totalTopics": number,
       "coveredTopics": number,
       "uncoveredTopics": [],
       "coveragePercentage": number
     }
   }
  `);
}

// Run the test
testSyllabusUpload().catch(console.error);
