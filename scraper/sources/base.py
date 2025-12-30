from abc import ABC, abstractmethod
import httpx
from typing import List, Dict, Optional

class BaseScraper(ABC):
    def __init__(self):
        self.headers = {
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }

    @abstractmethod
    async def get_article_urls(self) -> List[str]:
        """Fetch list of article URLs to process"""
        pass

    @abstractmethod
    async def parse_article(self, url: str) -> Optional[Dict]:
        """Parse a single article and return structured data"""
        pass

    async def fetch_page(self, url: str) -> str:
        async with httpx.AsyncClient() as client:
            response = await client.get(url, headers=self.headers, follow_redirects=True)
            return response.text
