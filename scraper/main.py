import asyncio
import os
import schedule
import time
from dotenv import load_dotenv
from sources.toi import TimesOfIndiaAdapter

load_dotenv()

async def run_scraper():
    print("Starting scraper job...")
    adapters = [TimesOfIndiaAdapter()]
    
    for adapter in adapters:
        try:
            print(f"Scraping {adapter.__class__.__name__}...")
            urls = await adapter.get_article_urls()
            print(f"Found {len(urls)} articles")
            
            for url in urls:
                # Check if exists in DB (TODO)
                article = await adapter.parse_article(url)
                if article:
                    # Save to DB (TODO)
                    print(f"Processed: {article['title']}")
                    
        except Exception as e:
            print(f"Error processing source: {e}")

def job():
    asyncio.run(run_scraper())

if __name__ == "__main__":
    # Run once on startup
    job()
    
    # Schedule daily
    schedule.every().day.at("06:00").do(job)
    
    print("Scheduler running...")
    while True:
        schedule.run_pending()
        time.sleep(60)
