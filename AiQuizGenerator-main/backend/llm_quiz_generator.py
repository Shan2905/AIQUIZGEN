import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from models import QuizOutput

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY must be set in environment variables")

llm = ChatGoogleGenerativeAI(
    model="gemini-1.5-flash",
    temperature=0.7,
    google_api_key=GEMINI_API_KEY
)

parser = JsonOutputParser(pydantic_object=QuizOutput)

prompt_template = """You are an expert educator creating engaging educational content.

Based on the Wikipedia article titled "{title}" with the following content:

{content}

Generate a comprehensive quiz following these exact requirements:

1. Create 5-7 multiple choice questions (MCQs)
   - Each question must have exactly 4 options
   - The correct_answer field must be the index (0-3) of the correct option
   - Each question must have a clear explanation

2. Provide a concise summary (2-3 sentences) of the article

3. List 5-10 key entities mentioned in the article

4. List 3-5 related topics that readers might find interesting

Output ONLY valid JSON matching this exact schema:
{format_instructions}

Make sure questions are clear, educational, and test understanding of key concepts.
"""

prompt = PromptTemplate(
    template=prompt_template,
    input_variables=["title", "content"],
    partial_variables={"format_instructions": parser.get_format_instructions()}
)

chain = prompt | llm | parser


def generate_quiz(title: str, content: str) -> QuizOutput:
    try:
        result = chain.invoke({"title": title, "content": content})
        quiz = QuizOutput(**result)
        return quiz
    except Exception as e:
        raise ValueError(f"Failed to generate quiz: {str(e)}")
