import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { redis } from '@/lib/redis';
import { prisma } from '@/lib/prisma';

// 🔥 Security: Strict Input Validation
const generateSchema = z.object({
  topic: z.string().min(5).max(200),
  category: z.enum(['business', 'technology', 'health', 'education', 'research']),
  language: z.string().min(2),
  userId: z.string(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = generateSchema.parse(body);

    // 🔥 Optimization: Rate Limiting (Max 3 generations per hour for free users)
    const rateLimitKey = `ratelimit:${validated.userId}`;
    const requests = await redis.incr(rateLimitKey);
    if (requests === 1) await redis.expire(rateLimitKey, 3600); // 1 hour
    if (requests > 3) {
      return NextResponse.json({ error: 'Rate limit exceeded. Upgrade to Premium.' }, { status: 429 });
    }

    // 🔥 Tech + AI Combo: Dynamic Prompt Engineering based on Category
    const systemPrompt = `You are an expert ${validated.category} author. Generate a highly structured, plagiarism-free, and verified outline for: "${validated.topic}" in ${validated.language}. Include 3 chapters with key insights and exercises.`;
    
    // Simulated AI Call (Replace with actual OpenAI / Anthropic API call)
    const aiResponse = {
      chapters: [
        { num: 1, title: 'Introduction', focus: 'Core concepts', wordCount: 1500 },
        { num: 2, title: 'Advanced Methods', focus: 'Deep dive', wordCount: 2000 },
        { num: 3, title: 'Conclusion', focus: 'Actionable takeaways', wordCount: 1000 }
      ],
      coverImage: `https://image.pollinations.ai/prompt/professional%20book%20cover%20${encodeURIComponent(validated.topic)}?width=400&height=600&nologo=true`
    };

    // 🔥 Business Logic: Auto-save to Database
    const newProduct = await prisma.product.create({
      data: {
        productId: `PROD-${Date.now().toString(36).toUpperCase()}`,
        title: validated.topic,
        description: `AI-Generated ${validated.category} content in ${validated.language}.`,
        basePrice: 799, // Will be updated by dynamic pricing engine
        category: validated.category,
        language: validated.language,
        sellerId: validated.userId,
        aiGenerated: true,
        qualityScore: 95,
      }
    });

    return NextResponse.json({ success: true, product: newProduct, content: aiResponse });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
