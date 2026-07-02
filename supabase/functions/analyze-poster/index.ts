import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageData } = await req.json();
    if (!imageData) {
      return new Response(JSON.stringify({ error: "No image data provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const AI_API_KEY = Deno.env.get("AI_API_KEY");
    if (!AI_API_KEY) {
      throw new Error("AI_API_KEY is not configured");
    }

    const AI_GATEWAY_URL = Deno.env.get("AI_GATEWAY_URL") ?? "https://ai.gateway.example.com/v1/chat/completions";
    const response = await fetch(AI_GATEWAY_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${AI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are PostrIQ — an expert AI design critic and pricing strategist. Analyze the poster image and return ONLY valid JSON with this exact structure:
{
  "overallScore": <number 1-10>,
  "categories": {
    "typography": <number 1-10>,
    "color": <number 1-10>,
    "layout": <number 1-10>,
    "visualHierarchy": <number 1-10>,
    "creativity": <number 1-10>
  },
  "improvements": ["<string>", "<string>", "<string>"],
  "targetAudience": "<string>",
  "bestUseCase": "<string>"
}

Rules:
- Be professional, constructive, specific, and insightful
- Act like an experienced creative director guiding a designer
- Provide 3-5 actionable, specific improvements (never generic)
- Never be harsh or insulting — be supportive`,
          },
          {
            role: "user",
            content: [
              { type: "text", text: "Analyze this poster design thoroughly. Return only JSON." },
              { type: "image_url", image_url: { url: imageData } },
            ],
          },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "poster_analysis",
              description: "Structured poster design analysis with scores and feedback",
              parameters: {
                type: "object",
                properties: {
                  overallScore: { type: "number", description: "Overall score 1-10" },
                  categories: {
                    type: "object",
                    properties: {
                      typography: { type: "number" },
                      color: { type: "number" },
                      layout: { type: "number" },
                      visualHierarchy: { type: "number" },
                      creativity: { type: "number" },
                    },
                    required: ["typography", "color", "layout", "visualHierarchy", "creativity"],
                  },
                  improvements: {
                    type: "array",
                    items: { type: "string" },
                    description: "3-5 specific actionable improvements",
                  },
                  targetAudience: { type: "string" },
                  bestUseCase: { type: "string" },
                },
                required: ["overallScore", "categories", "improvements", "targetAudience", "bestUseCase"],
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "poster_analysis" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    
    // Extract from tool call response
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    let result;
    if (toolCall) {
      result = JSON.parse(toolCall.function.arguments);
    } else {
      // Fallback to content parsing
      const content = data.choices?.[0]?.message?.content;
      result = JSON.parse(content);
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-poster error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Analysis failed" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
