import { exists, mapValues } from '../../runtime.ts';
export interface GetDeveloperAppResponseMetaStores {
  id: string;
  name: string;
  slug: string;
  isDefault: boolean;
}

export function GetDeveloperAppResponseMetaStoresFromJSON(json: any): GetDeveloperAppResponseMetaStores {
  return GetDeveloperAppResponseMetaStoresFromJSONTyped(json, false);
}

export function GetDeveloperAppResponseMetaStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppResponseMetaStores {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'slug': json['slug'],
    'isDefault': json['isDefault'],
  };
}

export function GetDeveloperAppResponseMetaStoresToJSON(value?: GetDeveloperAppResponseMetaStores | null): any {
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
    'isDefault': value.isDefault,
  };
}

