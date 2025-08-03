import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";
import { convertToCoreMessages, streamText } from "ai";

export const runtime = "edge";

export async function POST(req: Request) {
  const { messages, model = 'openai' } = await req.json();
  
  const systemPrompt = "You are a helpful AI assistant that specializes in analyzing forecasts and providing insights about data. You can help users understand their forecast data, update assumptions, and test different scenarios. When analyzing data, be thorough and provide actionable insights.";

  try {
    let result;
    
    if (model === 'anthropic') {
      result = await streamText({
        model: anthropic("claude-3-5-sonnet-20240620"),
        messages: convertToCoreMessages(messages),
        system: systemPrompt,
      });
    } else {
      result = await streamText({
        model: openai("gpt-4o"),
        messages: convertToCoreMessages(messages),
        system: systemPrompt,
      });
    }

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to generate response' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
} 