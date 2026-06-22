export interface Website {
  slug: string;
  title: string;
  description: string;
  url: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  colors: string[];
  scroll: string;
  date: string;
}

export interface WebsiteProps {
  websites: Website[];
}

export interface WebsiteDetailProps {
  website: Website;
}
