import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldSpaceResponseDataShowcase {
  itemId: string;
  title: string;
  imageUrl?: string | null;
  priceCents: number;
  roomSlug: string;
}

export function GetWorldSpaceResponseDataShowcaseFromJSON(json: any): GetWorldSpaceResponseDataShowcase {
  return GetWorldSpaceResponseDataShowcaseFromJSONTyped(json, false);
}

export function GetWorldSpaceResponseDataShowcaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSpaceResponseDataShowcase {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemId': json['itemId'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': json['priceCents'],
    'roomSlug': json['roomSlug'],
  };
}

export function GetWorldSpaceResponseDataShowcaseToJSON(value?: GetWorldSpaceResponseDataShowcase | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemId': value.itemId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'roomSlug': value.roomSlug,
  };
}

