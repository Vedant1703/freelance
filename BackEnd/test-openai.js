import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function testConnection() {
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: 'Hello!' }],
    });
    console.log('✅ API Key is valid!');
    console.log('Response:', response.choices[0]?.message?.content);
  } catch (error) {
    console.error('❌ API Key error:', error.message);
  }
}

testConnection();