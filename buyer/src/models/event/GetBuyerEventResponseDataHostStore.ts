import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerEventResponseDataHostStore {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
}

export function GetBuyerEventResponseDataHostStoreFromJSON(json: any): GetBuyerEventResponseDataHostStore {
  return GetBuyerEventResponseDataHostStoreFromJSONTyped(json, false);
}

export function GetBuyerEventResponseDataHostStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerEventResponseDataHostStore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'slug': json['slug'],
    'logoUrl': !exists(json, 'logoUrl') ? undefined : json['logoUrl'],
  };
}

export function GetBuyerEventResponseDataHostStoreToJSON(value?: GetBuyerEventResponseDataHostStore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'slug': value.slug,
    'logoUrl': value.logoUrl,
  };
}

