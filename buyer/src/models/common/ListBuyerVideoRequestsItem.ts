import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerVideoRequestsItem {
  id: string;
  slug: string;
  title: string;
  imageUrl: string;
  note?: string | null;
  status: string;
  videoUrl?: string | null;
  sellerNote?: string | null;
  answeredAt?: string | null;
  createdAt: string;
}

export function ListBuyerVideoRequestsItemFromJSON(json: any): ListBuyerVideoRequestsItem {
  return ListBuyerVideoRequestsItemFromJSONTyped(json, false);
}

export function ListBuyerVideoRequestsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVideoRequestsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'imageUrl': json['imageUrl'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'status': json['status'],
    'videoUrl': !exists(json, 'videoUrl') ? undefined : json['videoUrl'],
    'sellerNote': !exists(json, 'sellerNote') ? undefined : json['sellerNote'],
    'answeredAt': !exists(json, 'answeredAt') ? undefined : json['answeredAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListBuyerVideoRequestsItemToJSON(value?: ListBuyerVideoRequestsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'note': value.note,
    'status': value.status,
    'videoUrl': value.videoUrl,
    'sellerNote': value.sellerNote,
    'answeredAt': value.answeredAt,
    'createdAt': value.createdAt,
  };
}

