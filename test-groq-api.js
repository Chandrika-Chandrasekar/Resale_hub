import Groq from 'groq-sdk';

const API_KEY = 'YOUR GROQ API KEY';

async function testGroqAPI() {
    console.log('🚀 Testing Groq API...\n');

    try {
        const client = new Groq({
            apiKey: API_KEY
        });

        console.log('📡 Sending request to Groq API...');
        console.log('Model: openai/gpt-oss-120b\n');

        const completion = await client.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "user",
                    content: "Say hello and introduce yourself in one sentence!"
                }
            ],
            temperature: 1,
            max_completion_tokens: 8192,
            top_p: 1,
            reasoning_effort: "medium",
            stream: true,
            stop: null
        });

        console.log('✅ Connected! Streaming response:\n');
        console.log('-----------------------------------');

        let fullResponse = '';
        for await (const chunk of completion) {
            const content = chunk.choices[0]?.delta?.content || '';
            process.stdout.write(content);
            fullResponse += content;
        }

        console.log('\n-----------------------------------\n');
        console.log('✨ Test completed successfully!');
        console.log(`📊 Response length: ${fullResponse.length} characters`);

    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error('\nFull error:', error);
    }
}

testGroqAPI();
