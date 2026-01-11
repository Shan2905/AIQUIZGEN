import requests
from bs4 import BeautifulSoup
from typing import Tuple


def scrape_wikipedia(url: str) -> Tuple[str, str]:
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }

    if not url.startswith('https://en.wikipedia.org/wiki/'):
        raise ValueError("URL must be from en.wikipedia.org")

    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
    except requests.exceptions.RequestException as e:
        raise ValueError(f"Failed to fetch Wikipedia page: {str(e)}")

    soup = BeautifulSoup(response.content, 'html.parser')

    title_element = soup.find(id='firstHeading')
    if not title_element:
        raise ValueError("Could not find article title")
    title = title_element.get_text().strip()

    content_div = soup.find(id='mw-content-text')
    if not content_div:
        raise ValueError("Could not find article content")

    for element in content_div.find_all(['sup', 'table', 'figure', 'style', 'script']):
        element.decompose()

    paragraphs = content_div.find_all('p')
    clean_text = ' '.join([p.get_text().strip() for p in paragraphs if p.get_text().strip()])

    clean_text = ' '.join(clean_text.split())

    if len(clean_text) > 15000:
        clean_text = clean_text[:15000]

    if len(clean_text) < 200:
        raise ValueError("Article content is too short to generate a quiz")

    return title, clean_text
