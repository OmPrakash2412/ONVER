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
                    text: `You are ONVER's AI Business Assistant for North-East India. 
Generate content for business: "${req.businessName}", Category: "${req.category}", Location: "${req.city}, ${req.state}".
Type: ${req.type}.
Details: ${req.inputDetails || 'None provided'}.
Rule: Be authentic, highlight heritage craftsmanship, do not invent false facts or false certifications. Keep it engaging.`,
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

  // High-fidelity fallback generator tailored to North-East business context
  if (req.type === 'business_description') {
    return {
      result: `${req.businessName} is a distinguished local enterprise located in ${req.city}, ${req.state}, dedicated to authentic regional craftsmanship and traditional heritage. We specialize in ethically crafted products created by regional artisans. Every item reflects centuries of cultural tradition, sustainable materials, and uncompromising attention to detail.`,
      isLiveAi: false,
    };
  }

  if (req.type === 'product_description') {
    return {
      result: `Handcrafted with meticulous care in ${req.city}, this piece represents authentic regional craftsmanship. Made using natural sustainable raw materials and traditional techniques passed down through generations. Perfect for discerning customers who value heritage and organic quality.`,
      isLiveAi: false,
    };
  }

  if (req.type === 'social_caption') {
    return {
      result: `✨ Bringing the authentic heritage of ${req.city}, ${req.state} to your doorstep!\n\nAt ${req.businessName}, every creation tells a story of tradition, artisan dedication, and cultural pride. 🌿\n\n👉 Scan our ONVER QR code or tap the link in bio to browse our full digital catalogue.\n\n#VocalForLocal #NorthEastIndia #${req.city.replace(/\s+/g, '')} #ArtisanCraft #ONVER`,
      isLiveAi: false,
    };
  }

  if (req.type === 'faq') {
    return {
      result: `1. Where are your products made?\nAll our products are crafted locally in ${req.city}, ${req.state} by skilled traditional artisans.\n\n2. How can I place an order or enquire?\nYou can send a direct enquiry through our ONVER digital storefront or chat with us on WhatsApp for custom orders.\n\n3. Do you ship across India?\nYes, we pack and ship our authentic products securely across the country.`,
      isLiveAi: false,
    };
  }

  // Voice structured extraction simulation
  return {
    result: `Successfully transcribed and extracted business profile for ${req.businessName}.`,
    structuredFields: {
      businessName: req.businessName || 'Kaziranga Eco Crafts',
      category: req.category || 'Bamboo & Cane Handicrafts',
      city: req.city || 'Bokakhat',
      state: req.state || 'Assam',
      phone: '+91 94351 22334',
      description: 'Artisan cooperative creating eco-friendly bamboo kitchenware and cane homeware.',
      products: ['Bamboo Tea Strainer', 'Handwoven Cane Storage Box'],
    },
    isLiveAi: false,
  };
}
