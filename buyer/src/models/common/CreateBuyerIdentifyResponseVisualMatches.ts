import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerIdentifyResponseVisualMatches {
  slug: string;
  title: string;
  priceCents: number;
  imageUrl?: string | null;
  /**
   * Cosine similarity. Higher is closer.
   */
  score: number;
}

export function CreateBuyerIdentifyResponseVisualMatchesFromJSON(json: any): CreateBuyerIdentifyResponseVisualMatches {
  return CreateBuyerIdentifyResponseVisualMatchesFromJSONTyped(json, false);
}

export function CreateBuyerIdentifyResponseVisualMatchesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerIdentifyResponseVisualMatches {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'score': json['score'],
  };
}

export function CreateBuyerIdentifyResponseVisualMatchesToJSON(value?: CreateBuyerIdentifyResponseVisualMatches | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'priceCents': value.priceCents,
    'imageUrl': value.imageUrl,
    'score': value.score,
  };
}

