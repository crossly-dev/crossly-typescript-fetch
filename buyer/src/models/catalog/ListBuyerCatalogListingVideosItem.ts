import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerCatalogListingVideosItem {
  id: string;
  videoUrl: string;
  question?: string | null;
  sellerNote?: string | null;
  answeredAt: string;
}

export function ListBuyerCatalogListingVideosItemFromJSON(json: any): ListBuyerCatalogListingVideosItem {
  return ListBuyerCatalogListingVideosItemFromJSONTyped(json, false);
}

export function ListBuyerCatalogListingVideosItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerCatalogListingVideosItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'videoUrl': json['videoUrl'],
    'question': !exists(json, 'question') ? undefined : json['question'],
    'sellerNote': !exists(json, 'sellerNote') ? undefined : json['sellerNote'],
    'answeredAt': json['answeredAt'],
  };
}

export function ListBuyerCatalogListingVideosItemToJSON(value?: ListBuyerCatalogListingVideosItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'videoUrl': value.videoUrl,
    'question': value.question,
    'sellerNote': value.sellerNote,
    'answeredAt': value.answeredAt,
  };
}

