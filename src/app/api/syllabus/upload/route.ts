import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongoose';
import Syllabus from '@/models/Syllabus';
import GeneratedPlaylist from '@/models/GeneratedPlaylist';
import * as pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import Tesseract from 'tesseract.js';

// Simplified PDF text extraction
async function extractTextFromPDF(buffer: ArrayBuffer): Promise<string> {
  try {
    const parseFn = (pdfParse as unknown as { default?: (data: Buffer) => Promise<{ text: string }> })
      .default || (pdfParse as unknown as (data: Buffer) => Promise<{ text: string }>);
    if (!parseFn) {
      console.warn('PDF parser not available');
      return '';
    }
    const data = await parseFn(Buffer.from(buffer));
    const text = data?.text || '';
    console.log('PDF extraction successful. Text length:', text.length);
    return text;
  } catch (error) {
    console.error('PDF extraction error:', error instanceof Error ? error.message : String(error));
    return '';
  }
}

async function extractTextFromDocx(buffer: ArrayBuffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer: Buffer.from(buffer) });
    const text = result?.value || '';
    console.log('DOCX extraction successful. Text length:', text.length);
    return text;
  } catch (error) {
    console.error('DOCX extraction error:', error instanceof Error ? error.message : String(error));
    return '';
  }
}

async function extractTextFromImage(buffer: ArrayBuffer, fileName: string): Promise<string> {
  try {
    console.log('Starting OCR for image:', fileName);
    
    // Convert buffer to Base64 for Tesseract
    const base64Image = Buffer.from(buffer).toString('base64');
    const mimeType = fileName.toLowerCase().includes('.png') ? 'image/png' : 'image/jpeg';
    const dataUri = `data:${mimeType};base64,${base64Image}`;
    
    // Run OCR using Tesseract.js
    const result = await Tesseract.recognize(dataUri, 'eng');
    const text = result.data.text || '';
    
    console.log('OCR extraction successful. Text length:', text.length);
    if (text.length > 0) {
      console.log('First 200 chars of OCR:', text.substring(0, 200));
    }
    
    return text;
  } catch (error) {
    console.error('Image OCR extraction error:', error instanceof Error ? error.message : String(error));
    return '';
  }
}

// Enhanced topic extraction with better parsing
function extractTopics(text: string): string[] {
  const normalized = text.replace(/\r/g, '');
  const lines = normalized.split('\n');
  const topics: string[] = [];

  // DEBUG: Log the actual text being processed
  console.log('===== TOPIC EXTRACTION DEBUG =====');
  console.log('Total lines:', lines.length);
  console.log('First 20 lines:');
  lines.slice(0, 20).forEach((line: string, idx: number) => {
    console.log(`[${idx}]: "${line}"`);
  });
  console.log('==================================\n');

  // Strategy 1: Extract explicit Unit/Module/Week/Chapter headings with names
  // Much more flexible regex to handle OCR artifacts and spacing issues
  const unitPatterns = [
    /^[\s*\-]*(?:unit|module|week|chapter)\s*\d+\s*[:.\-\s]+(.+?)$/im, // Standard
    /(?:unit|module|week|chapter)\s*\d+\s*[:.\-\s]+([A-Za-z\s&/()\-]+)(?:\n|$)/gi, // Inline
    /^[\s*]*(?:unit|module|week|chapter)\s+(\d+)[:\.\s\-]+([^\n]+)$/gim, // Alt format
  ];
  
  // Try each pattern
  for (const pattern of unitPatterns) {
    if (pattern.global) {
      const matches = normalized.matchAll(pattern);
      for (const match of matches) {
        let unitName = match[match.length - 1]?.trim(); // Get last capture group
        if (!unitName && match[1]) unitName = match[1].trim();
        
        if (unitName && unitName.length >= 3 && unitName.length <= 200) {
          // Remove "Unit X" from start if it's there
          unitName = unitName.replace(/^(?:unit|module|week|chapter)\s*\d+\s*[:.\-\s]*/i, '').trim();
          if (unitName && !topics.includes(unitName)) {
            console.log('Found unit via pattern:', unitName);
            topics.push(unitName);
          }
        }
      }
    } else {
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.toLowerCase().startsWith('total')) continue;
        
        const match = trimmed.match(pattern);
        if (match) {
          let unitName = match[match.length - 1]?.trim();
          if (!unitName && match[1]) unitName = match[1].trim();
          
          if (unitName && unitName.length >= 3 && unitName.length <= 200) {
            unitName = unitName.replace(/^(?:unit|module|week|chapter)\s*\d+\s*[:.\-\s]*/i, '').trim();
            if (unitName && !topics.includes(unitName)) {
              console.log('Found unit via pattern:', unitName);
              topics.push(unitName);
            }
          }
        }
      }
    }
  }

  if (topics.length > 0) {
    console.log('Successfully extracted units via explicit patterns:', topics);
    return topics.slice(0, 50);
  }

  // Strategy 2: Extract topics with common academic keywords
  const topicKeywords = [
    'introduction', 'foundations', 'overview', 'basics', 'applications', 'types',
    'search', 'knowledge', 'problem solving', 'learning', 'reinforcement', 
    'deep learning', 'agents', 'planning', 'representation', 'constraint satisfaction',
    'decision', 'optimization', 'reasoning', 'heuristics', 'algorithms'
  ];
  
  for (const line of lines) {
    const cleaned = line.replace(/^[-*\d.\s#()|\t]+/, '').trim();
    const lowerCleaned = cleaned.toLowerCase();
    
    if (topicKeywords.some(kw => lowerCleaned.startsWith(kw)) && 
        cleaned.length >= 3 && cleaned.length <= 200) {
      if (!topics.includes(cleaned)) {
        console.log('Found topic via keyword:', cleaned);
        topics.push(cleaned);
      }
    }
    if (topics.length >= 30) break;
  }

  if (topics.length > 0) {
    console.log('Successfully extracted topics via keywords:', topics);
    return topics.slice(0, 50);
  }

  // Strategy 3: Look for capitalized lines (potential topics)
  for (const line of lines) {
    const cleaned = line.replace(/^[-*\d.\s#()|\t]+/, '').trim();
    
    if (cleaned && /^[A-Z]/.test(cleaned) && 
        cleaned.length >= 5 && cleaned.length <= 200 &&
        !cleaned.startsWith('http') && 
        !cleaned.startsWith('[') && 
        !cleaned.toLowerCase().includes('total') && 
        !cleaned.toLowerCase().includes('hours') &&
        !cleaned.toLowerCase().includes('marks') &&
        !cleaned.toLowerCase().includes('syllabus')) {
      if (!topics.includes(cleaned)) {
        console.log('Found capitalized topic:', cleaned);
        topics.push(cleaned);
      }
    }
    if (topics.length >= 30) break;
  }

  if (topics.length > 0) {
    console.log('Successfully extracted topics via capitalization:', topics);
    return topics.slice(0, 50);
  }

  // Strategy 4: Generic sentence-based fallback
  const sentenceCandidates = normalized
    .split(/[.;\n]/)
    .map((s) => s.trim())
    .filter((s) => s.split(' ').length >= 3 && s.length <= 200 && s.length >= 5);

  for (const s of sentenceCandidates) {
    if (!topics.includes(s)) topics.push(s);
    if (topics.length >= 30) break;
  }

  console.log('Final extracted topics:', topics);
  return topics.slice(0, 50);
}

// Generate sub-topics from main topic for better search coverage
function generateSearchQueries(topic: string): string[] {
  const queries = [topic];
  
  // Add common variations
  if (!topic.includes('tutorial')) queries.push(`${topic} tutorial`);
  if (!topic.includes('learn')) queries.push(`learn ${topic}`);
  if (!topic.includes('programming')) queries.push(`${topic} programming`);
  if (!topic.includes('basics')) queries.push(`${topic} basics`);
  if (!topic.includes('advanced')) queries.push(`${topic} advanced`);
  
  return queries;
}

// Track coverage of all topics
interface TopicCoverage {
  topic: string;
  isCovered: boolean;
  videosFound: number;
  videos: Array<{ videoId: string; title: string; channelTitle: string }>;
}

function isGoogleDocUrl(url: string) {
  return url.includes('docs.google.com/document/d/');
}

function extractGoogleDocId(url: string) {
  const match = url.match(/\/document\/d\/([a-zA-Z0-9-_]+)/);
  return match?.[1] || null;
}

function isPdfUrl(url: string) {
  return url.toLowerCase().includes('.pdf');
}

async function fetchGoogleDocText(url: string): Promise<string> {
  const docId = extractGoogleDocId(url);
  if (!docId) return '';
  const exportUrl = `https://docs.google.com/document/d/${docId}/export?format=txt`;
  const res = await fetch(exportUrl);
  if (!res.ok) return '';
  return await res.text();
}

async function fetchPdfText(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) return '';
  const buffer = await res.arrayBuffer();
  return await extractTextFromPDF(buffer);
}

async function googleCustomSearch(query: string): Promise<string[]> {
  const apiKey = process.env.GOOGLE_SEARCH_API_KEY;
  const cx = process.env.GOOGLE_SEARCH_CX;
  if (!apiKey || !cx || apiKey.startsWith('your_') || cx.startsWith('your_')) return [];

  const url = `https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(query)}&key=${apiKey}&cx=${cx}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  const items = data.items || [];
  return items.map((item: { link: string }) => item.link).filter(Boolean);
}

async function fetchSyllabusFromGoogle(params: {
  institution?: string | null;
  courseCode?: string | null;
  semester?: string | null;
}): Promise<string> {
  const { institution, courseCode, semester } = params;
  const baseQuery = [institution, courseCode, semester, 'syllabus'].filter(Boolean).join(' ');
  if (!baseQuery) return '';

  const queries = [
    `${baseQuery} site:docs.google.com/document`,
    `${baseQuery} filetype:pdf`,
    `${baseQuery} syllabus pdf`,
  ];

  const urlSet = new Set<string>();
  for (const q of queries) {
    const links = await googleCustomSearch(q);
    links.forEach((l) => urlSet.add(l));
  }

  const urls = Array.from(urlSet).slice(0, 6);
  const texts: string[] = [];

  for (const url of urls) {
    try {
      if (isGoogleDocUrl(url)) {
        const text = await fetchGoogleDocText(url);
        if (text) texts.push(text);
      } else if (isPdfUrl(url)) {
        const text = await fetchPdfText(url);
        if (text) texts.push(text);
      }
    } catch (err) {
      console.error('Error fetching syllabus from URL:', url, err);
    }
  }

  return texts.join('\n\n');
}

async function extractTextFromFiles(formData: FormData): Promise<string> {
  const extractedTexts: string[] = [];
  
  console.log('Starting file extraction from form data...');
  
  for (const [key, value] of formData.entries()) {
    console.log(`Processing form entry: ${key}, type: ${value instanceof File ? value.type : 'not a file'}`);
    
    if (key.startsWith('file_') && value instanceof File) {
      console.log(`Found file: ${value.name}, size: ${value.size}, type: ${value.type}`);
      
      try {
        if (value.type === 'application/pdf') {
          console.log(`Extracting PDF: ${value.name}`);
          const buffer = await value.arrayBuffer();
          const text = await extractTextFromPDF(buffer);
          if (text && text.trim().length > 0) {
            extractedTexts.push(text);
            console.log(`PDF extracted successfully: ${value.name}, text length: ${text.length}`);
          } else {
            console.warn(`PDF extraction returned empty text for: ${value.name}`);
          }
        } else if (value.type === 'text/plain') {
          console.log(`Extracting text file: ${value.name}`);
          const text = await value.text();
          if (text && text.trim().length > 0) {
            extractedTexts.push(text);
            console.log(`Text file extracted: ${value.name}, length: ${text.length}`);
          }
        } else if (value.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
          console.log(`Extracting DOCX: ${value.name}`);
          const buffer = await value.arrayBuffer();
          const text = await extractTextFromDocx(buffer);
          if (text && text.trim().length > 0) {
            extractedTexts.push(text);
            console.log(`DOCX extracted successfully: ${value.name}, text length: ${text.length}`);
          } else {
            console.warn(`DOCX extraction returned empty text for: ${value.name}`);
          }
        } else if (value.type.includes('word') || value.type === 'application/msword') {
          console.warn(`Unsupported file type (legacy .doc): ${value.type}`);
        } else if (value.type.startsWith('image/')) {
          console.log(`Image file detected: ${value.name}. Starting OCR extraction...`);
          const buffer = await value.arrayBuffer();
          const text = await extractTextFromImage(buffer, value.name);
          if (text && text.trim().length > 0) {
            extractedTexts.push(text);
            console.log(`Image OCR extracted successfully: ${value.name}, text length: ${text.length}`);
          } else {
            console.warn(`Image OCR extraction returned empty text for: ${value.name}`);
          }
        } else {
          console.warn(`Unsupported file type: ${value.type}`);
        }
      } catch (err) {
        console.error(`Error processing file ${value.name}:`, err instanceof Error ? err.message : String(err));
      }
    }
  }
  
  const finalText = extractedTexts.join('\n\n');
  console.log(`File extraction complete. Total extracted text length: ${finalText.length}`);
  return finalText;
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized - Please sign in first' }, { status: 401 });
    }

    const origin = request.headers.get('origin') || process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const formData = await request.formData();
    
    const institution = formData.get('institution') as string;
    const courseCode = formData.get('courseCode') as string;
    const semester = formData.get('semester') as string;
    let syllabus = formData.get('syllabus') as string;

    console.log('\n===== SYLLABUS UPLOAD =====');
    console.log('Institution:', institution);
    console.log('Course Code:', courseCode);
    console.log('Semester:', semester);
    console.log('Manual text input length:', syllabus?.length || 0);

    // Extract text from uploaded files
    const fileText = await extractTextFromFiles(formData);
    console.log('Extracted file text length:', fileText.length);
    
    if (fileText && fileText.trim().length > 0) {
      syllabus = syllabus ? `${syllabus}\n\n${fileText}` : fileText;
      console.log('Using extracted file content. Total syllabus length:', syllabus.length);
    } else if (syllabus && syllabus.trim().length > 0) {
      console.log('Using manual text input. Length:', syllabus.length);
    } else {
      console.warn('No file or manual text provided');
    }

    const googleText = await fetchSyllabusFromGoogle({ institution, courseCode, semester });
    if (googleText && googleText.trim().length > 0) {
      syllabus = syllabus ? `${syllabus}\n\n${googleText}` : googleText;
      console.log('Added Google search results. Total length:', syllabus.length);
    }

    if (!syllabus || syllabus.trim().length === 0) {
      console.error('ERROR: No syllabus content available');
      return NextResponse.json({ 
        error: 'No syllabus content provided. Please upload a file or paste text content.' 
      }, { status: 400 });
    }

    await connectToDatabase();

    console.log('Final syllabus content length:', syllabus.length);
    console.log('First 500 chars:', syllabus.substring(0, 500));

    const record = await Syllabus.create({
      userId: session.user.id,
      institutionName: institution || 'Unknown',
      courseCode: courseCode || null,
      semester: semester || null,
      syllabusContent: syllabus,
    });

    const topics = extractTopics(syllabus);
    console.log('Extracted topics count:', topics.length);
    console.log('Topics:', topics);
    
    if (topics.length === 0) {
      console.error('ERROR: No topics could be extracted from syllabus');
      return NextResponse.json({ 
        error: 'Could not extract any topics from the provided syllabus content. Please ensure the content contains structured units or topics.'
      }, { status: 400 });
    }

    const playlistStructure = {
      title: `${institution || 'Course'} Playlist`,
      chapters: topics.map((topic, idx) => ({
        number: idx + 1,
        title: topic,
      })),
    };

    // Enhanced video search with coverage tracking
    const topicCoverageMap = new Map<string, TopicCoverage>();
    const videoList = [] as Array<{ topic: string; videos: Array<{ videoId: string; title: string; channelTitle: string; thumbnail?: string }> }>;

    for (const topic of topics) {
      const searchQueries = generateSearchQueries(topic);
      const allVideos: Array<{ videoId: string; title: string; channelTitle: string; thumbnail?: string }> = [];
      let foundVideos = false;

      // Try multiple search queries to ensure topic coverage
      for (const query of searchQueries) {
        if (foundVideos && allVideos.length >= 3) break;
        
        try {
          const response = await fetch(`${origin}/api/youtube`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query, maxResults: 5, sortBy: 'viewCount' }),
          });
          
          const data = response.ok ? await response.json() : { videos: [] };
          if (data.videos && data.videos.length > 0) {
            // Add unique videos (avoid duplicates)
            for (const video of data.videos) {
              if (!allVideos.some(v => v.videoId === video.videoId) && allVideos.length < 5) {
                allVideos.push(video);
              }
            }
            foundVideos = true;
          }
        } catch (err) {
          console.error(`Error searching for query "${query}":`, err);
        }
      }

      if (allVideos.length === 0) {
        const fallbackQuery = [topic, courseCode, institution].filter(Boolean).join(' ');
        try {
          const response = await fetch(`${origin}/api/youtube`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: fallbackQuery || 'programming', maxResults: 5, sortBy: 'viewCount' }),
          });
          const data = response.ok ? await response.json() : { videos: [] };
          if (data.videos && data.videos.length > 0) {
            for (const video of data.videos) {
              if (!allVideos.some(v => v.videoId === video.videoId) && allVideos.length < 5) {
                allVideos.push(video);
              }
            }
          }
        } catch (err) {
          console.error('Fallback search error:', err);
        }
      }

      // Track coverage
      topicCoverageMap.set(topic, {
        topic,
        isCovered: allVideos.length > 0,
        videosFound: allVideos.length,
        videos: allVideos.slice(0, 3), // Top 3 videos
      });

      if (allVideos.length > 0) {
        videoList.push({
          topic,
          videos: allVideos.slice(0, 3),
        });
      } else {
        // Mark topic as potentially uncovered
        videoList.push({
          topic,
          videos: [],
        });
      }
    }

    const playlist = await GeneratedPlaylist.create({
      userId: session.user.id,
      syllabusId: record._id.toString(),
      playlistStructure,
      videoList,
    });

    // Calculate coverage statistics
    const coveredTopics = Array.from(topicCoverageMap.values()).filter(t => t.isCovered).length;
    const coverageStats = {
      totalTopics: topics.length,
      coveredTopics,
      uncoveredTopics: topics.map((topic, idx) => ({
        number: idx + 1,
        topic,
        suggested: topicCoverageMap.get(topic)?.isCovered === false,
      })).filter(t => !topicCoverageMap.get(t.topic)?.isCovered),
      coveragePercentage: topics.length > 0 ? Math.round((coveredTopics / topics.length) * 100) : 0,
    };

    console.log('Playlist created successfully with', topics.length, 'topics');
    console.log('===== END SYLLABUS UPLOAD =====\n');

    return NextResponse.json({ 
      playlistId: playlist._id.toString(), 
      topics, 
      videoList,
      coverageStats,
      message: `Successfully created playlist for ${institution || 'course'} with ${coverageStats.coveragePercentage}% topic coverage`
    });
  } catch (error) {
    console.error('Error processing syllabus:', error instanceof Error ? error.message : String(error));
    return NextResponse.json({ error: 'Failed to save syllabus' }, { status: 500 });
  }
}
