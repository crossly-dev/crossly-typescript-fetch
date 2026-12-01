import { exists, mapValues } from '../../runtime.ts';
export interface ListWeb3SearchTokensItemCollection {
  name?: string | null;
  slug?: string | null;
  verified: boolean;
}

export function ListWeb3SearchTokensItemCollectionFromJSON(json: any): ListWeb3SearchTokensItemCollection {
  return ListWeb3SearchTokensItemCollectionFromJSONTyped(json, false);
}

export function ListWeb3SearchTokensItemCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3SearchTokensItemCollection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'verified': json['verified'],
  };
}

export function ListWeb3SearchTokensItemCollectionToJSON(value?: ListWeb3SearchTokensItemCollection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'slug': value.slug,
    'verified': value.verified,
  };
}

