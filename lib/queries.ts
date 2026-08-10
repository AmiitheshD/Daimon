import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import type { Article, Snippet, Spotlight, Resource } from "@/lib/types";

// Every function below is defensive on purpose: if Supabase isn't configured
// yet, or a query fails, or a table is empty, pages should render an empty
// state rather than throw. Nothing here should ever crash a page.

export async function getArticles(): Promise<Article[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false });
  if (error) {
    console.error("getArticles:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("getArticleBySlug:", error.message);
    return null;
  }
  return data;
}

export async function getSnippets(): Promise<Snippet[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from("snippets")
    .select("*")
    .order("published_at", { ascending: false });
  if (error) {
    console.error("getSnippets:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getSpotlights(): Promise<Spotlight[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from("spotlights")
    .select("*")
    .order("published_at", { ascending: false });
  if (error) {
    console.error("getSpotlights:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getSpotlightBySlug(slug: string): Promise<Spotlight | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase
    .from("spotlights")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("getSpotlightBySlug:", error.message);
    return null;
  }
  return data;
}

export async function getResources(): Promise<Resource[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from("resources")
    .select("*")
    .order("published_at", { ascending: false });
  if (error) {
    console.error("getResources:", error.message);
    return [];
  }
  return data ?? [];
}
