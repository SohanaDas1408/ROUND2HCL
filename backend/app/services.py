import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

async def generate_path(data: dict):
    # Simple placeholder: ask the LLM for a learning path
    response = client.chat.completions.create(
        model='gpt-4o-mini',
        messages=[{'role': 'user', 'content': f'Generate a personalized learning path based on: {data}'}]
    )
    return {'recommendation': response.choices[0].message.content}
