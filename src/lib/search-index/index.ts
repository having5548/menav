import type { CardViewModel } from '../../types/card';
import type { SiteModel } from '../../types/model';
import type {
  SearchIndexItem,
  SearchIndexPayload,
} from '../../types/search';

const SEARCH_INDEX_SCHEMA_VERSION = 1;
const MENAV_SEARCH_INDEX_FILE = 'search-index.json';

function createSearchIndexItem(card: CardViewModel): SearchIndexItem {
  return {
    pageId: card.pageId,
    title: card.title,
    description: card.description,
    url: card.safeUrl,
    icon: card.icon,
    type: card.type,
    ...(card.style ? { style: card.style } : {}),
    ...(card.faviconUrl ? { faviconUrl: card.faviconUrl } : {}),
    ...(card.forceIconMode ? { forceIconMode: card.forceIconMode } : {}),
    ...(card.categoryId ? { categoryId: card.categoryId } : {}),
    ...(card.categoryName ? { categoryName: card.categoryName } : {}),
    ...(card.categoryPath && card.categoryPath.length > 0 ? { categoryPath: card.categoryPath } : {}),
    ...(card.publishedAt ? { publishedAt: card.publishedAt } : {}),
    ...(card.source ? { source: card.source } : {}),
    ...(card.language ? { language: card.language } : {}),
    ...(card.languageColor ? { languageColor: card.languageColor } : {}),
    ...(card.stars !== undefined ? { stars: card.stars } : {}),
    ...(card.forks !== undefined ? { forks: card.forks } : {}),
    ...(card.issues !== undefined ? { issues: card.issues } : {}),
    ...(card.external !== undefined ? { external: card.external } : {}),
    searchText: card.searchText,
  };
}

// 索引时间戳跟随构建时间（model.meta.generatedAt），避免同一份配置每次构建产出不同字节。
function resolveGeneratedAt(meta: unknown): string {
  const generatedAt =
    meta && typeof meta === 'object' ? (meta as { generatedAt?: unknown }).generatedAt : undefined;
  if (generatedAt instanceof Date) return generatedAt.toISOString();
  const text = typeof generatedAt === 'string' ? generatedAt.trim() : '';
  return text || new Date().toISOString();
}

function buildSearchIndex(model: SiteModel): SearchIndexPayload {
  const sources = model.searchSources;
  const items = sources.map((source) => createSearchIndexItem(source));

  return {
    schemaVersion: SEARCH_INDEX_SCHEMA_VERSION,
    generatedAt: resolveGeneratedAt(model.meta),
    items,
  };
}

export {
  MENAV_SEARCH_INDEX_FILE,
  SEARCH_INDEX_SCHEMA_VERSION,
  buildSearchIndex,
};
export type { SearchIndexItem, SearchIndexPayload };
