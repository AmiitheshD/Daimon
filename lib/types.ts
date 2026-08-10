export type Article = {
  id: string;
  slug: string;
  title: string;
  dek: string | null;
  author: string;
  cover_image_url: string | null;
  body: string;
  tags: string[] | null;
  featured: boolean;
  published_at: string;
};

export type Snippet = {
  id: string;
  author: string;
  body: string;
  published_at: string;
};

export type Spotlight = {
  id: string;
  slug: string;
  name: string;
  role: string | null;
  photo_url: string | null;
  intro: string | null;
  body: string;
  author: string;
  published_at: string;
};

export type ResourceType = "podcast" | "video" | "article";

export type Resource = {
  id: string;
  title: string;
  type: ResourceType;
  url: string;
  source: string | null;
  thumbnail_url: string | null;
  description: string | null;
  added_by: string | null;
  published_at: string;
};
