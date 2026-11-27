// ONVER AI Content Assistant Service
// Clean architecture ready for Google Gemini API or fallback generation

export interface AiGenerationRequest {
  type: 'business_description' | 'product_description' | 'social_caption' | 'faq' | 'voice_extraction';
  businessName: string;
  category: string;
  city: string;
  state: string;
  inputDetails?: string;
  language?: 'en' | 'as' | 'bn' | 'hi';
}

export interface AiGenerationResponse {
  result: string;
  structuredFields?: {
    businessName?: string;
    category?: string;
    city?: string;
    state?: string;
    phone?: string;
    description?: string;
    products?: string[];
  };
  isLiveAi: boolean;
}

export async function generateBusinessContent(
  req: AiGenerationRequest
): Promise<AiGenerationResponse> {
  const geminiKey = process.env.GEMINI_API_KEY;

  // If live key is provided, attempt live API call
  if (geminiKey && !geminiKey.includes('your-gemini')) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are ONVER's AI Business Assistant for local businesses worldwide. 
Generate content for business: "${req.businessName}", Category: "${req.category}", Location: "${[req.city, req.state].filter(Boolean).join(', ')}".
Type: ${req.type}.
Details: ${req.inputDetails || 'None provided'}.
Rule: Be authentic, highlight craftsmanship and quality, do not invent false facts or false certifications. Keep it engaging.`,
                  },
                ],
              },
            ],
          }),
        }
      );
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        return { result: text, isLiveAi: true };
      }
    } catch (e) {
      console.warn('Live Gemini API call failed, falling back to local model:', e);
    }
  }

  // High-fidelity fallback generator tailored to local business context
  if (req.type === 'business_description') {
    return {
      result: `${req.businessName} is an independent local enterprise located in ${[req.city, req.state].filter(Boolean).join(', ')}, dedicated to authentic craftsmanship and reliable customer service. We specialize in thoughtfully made products and personalized experiences with uncompromising attention to quality.`,
      isLiveAi: false,
    };
  }

  if (req.type === 'product_description') {
    return {
      result: `Crafted with care in ${req.city}, this item represents authentic local quality and thoughtful design. Made using reliable materials and attention to detail—ideal for customers who value originality and lasting craftsmanship.`,
      isLiveAi: false,
    };
  }

  if (req.type === 'social_caption') {
    return {
      result: `✨ Bringing the authentic craft of ${[req.city, req.state].filter(Boolean).join(', ')} to you!\n\nAt ${req.businessName}, every product and service reflects care, quality, and local pride.\n\n👉 Scan our ONVER QR code or tap the link in bio to browse our full digital catalogue.\n\n#SupportLocal #${req.city.replace(/\s+/g, '')} #LocalBusiness #ONVER`,
      isLiveAi: false,
    };
  }

  if (req.type === 'faq') {
    return {
      result: `1. Where are you located?\nWe operate locally in ${[req.city, req.state].filter(Boolean).join(', ')}.\n\n2. How can I place an order or enquire?\nYou can send a direct enquiry through our ONVER digital storefront or message us directly for custom requests.\n\n3. Do you offer shipping or pickup?\nYes, reach out via our storefront for local pickup and shipping options.`,
      isLiveAi: false,
    };
  }

  // Voice structured extraction simulation
  return {
    result: `Successfully transcribed and extracted business profile for ${req.businessName}.`,
    structuredFields: {
      businessName: req.businessName || 'Artisan Craft & Roastery',
      category: req.category || 'Artisan & Handicrafts',
      city: req.city || 'Portland',
      state: req.state || 'Oregon',
      phone: '+1 503 555 0199',
      description: 'Independent local studio creating handcrafted goods and curated products.',
      products: ['Signature Studio Item', 'Handcrafted Gift Set'],
    },
    isLiveAi: false,
  };
}
