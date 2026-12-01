import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3TokenResponseCollection {
  name?: string | null;
  imageUrl?: string | null;
  description?: string | null;
  slug?: string | null;
}

export function GetWeb3TokenResponseCollectionFromJSON(json: any): GetWeb3TokenResponseCollection {
  return GetWeb3TokenResponseCollectionFromJSONTyped(json, false);
}

export function GetWeb3TokenResponseCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3TokenResponseCollection {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
  };
}

export function GetWeb3TokenResponseCollectionToJSON(value?: GetWeb3TokenResponseCollection | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'imageUrl': value.imageUrl,
    'description': value.description,
    'slug': value.slug,
  };
}

