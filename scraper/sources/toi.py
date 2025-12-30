from bs4 import BeautifulSoup
from .base import BaseScraper
import datetime
from typing import List, Dict, Optional

class TimesOfIndiaAdapter(BaseScraper):
    BASE_URL = "https://timesofindia.indiatimes.com"
    SECTIONS = ["/india", "/city"]

    async def get_article_urls(self) -> List[str]:
        urls = []
        for section in self.SECTIONS:
            html = await self.fetch_page(f"{self.BASE_URL}{section}")
            soup = BeautifulSoup(html, 'html.parser')
            # Look for news links (this selector needs to be adjusted based on actual TOI layout)
            links = soup.select("a[href*='/articleshow/']")
            for link in links:
                href = link.get('href')
                if href and href.startswith('http'):
                    urls.append(href)
                elif href:
                    urls.append(f"{self.BASE_URL}{href}")
        return list(set(urls))

    async def parse_article(self, url: str) -> Optional[Dict]:
        try:
            html = await self.fetch_page(url)
            soup = BeautifulSoup(html, 'html.parser')
            
            title = soup.select_one('h1')
            content = soup.select_one('.article_content') or soup.find(text=True)
            
            if not title:
                return None

            return {
                'url': url,
                'title': title.get_text().strip(),
                'content': content.get_text().strip() if content else "",
                'published_at':  datetime.datetime.now().isoformat(), # Placeholder
                'source': 'Attempts Of India'
            }
        except Exception as e:
            print(f"Error parsing {url}: {e}")
            return None
