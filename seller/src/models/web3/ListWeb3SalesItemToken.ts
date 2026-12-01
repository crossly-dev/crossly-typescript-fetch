import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3SalesItemToken {
  name?: string | null;
  imageUrl?: string | null;
  thumbUrl?: string | null;
}

export function ListWeb3SalesItemTokenFromJSON(json: any): ListWeb3SalesItemToken {
  return ListWeb3SalesItemTokenFromJSONTyped(json, false);
}

export function ListWeb3SalesItemTokenFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SalesItemToken {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
  };
}

export function ListWeb3SalesItemTokenToJSON(value?: ListWeb3SalesItemToken | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'imageUrl': value.imageUrl,
    'thumbUrl': value.thumbUrl,
  };
}

