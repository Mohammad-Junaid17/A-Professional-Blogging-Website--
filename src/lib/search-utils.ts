import { SupabaseClient } from "@supabase/supabase-js";

export function buildDiacriticRegex(query: string) {
  // Escape regex special characters
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  
  // Mapping of common English letters to their transliterated diacritic forms
  const map: Record<string, string> = {
    'a': '[aāAĀ]',
    'i': '[iīIĪ]',
    'u': '[uūUŪ]',
    's': '[sṣśšSṢŚŠ]',
    'd': '[dḍDḌ]',
    't': '[tṭTṬ]',
    'z': '[zẓZẒ]',
    'h': '[hḥHḤ]'
  };
  
  // Replace plain letters with their diacritic equivalents
  const withDiacritics = escaped.replace(/[aiusdtzh]/ig, (match) => map[match.toLowerCase()] || match);
  
  return `.*${withDiacritics}.*`;
}

export async function getTranslatedContentIds(
  supabase: SupabaseClient, 
  query: string, 
  contentType: string
): Promise<string[]> {
  const { data: tm } = await supabase
    .from("translations")
    .select("content_id")
    .eq("content_type", contentType)
    .ilike("content", `%${query}%`)
    .limit(50);
    
  return tm ? tm.map(t => t.content_id) : [];
}
