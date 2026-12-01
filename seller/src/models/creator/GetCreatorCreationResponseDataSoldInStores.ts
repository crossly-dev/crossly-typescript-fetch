import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCreationResponseDataSoldInStores {
  id: string;
  name: string;
  href: string;
}

export function GetCreatorCreationResponseDataSoldInStoresFromJSON(json: any): GetCreatorCreationResponseDataSoldInStores {
  return GetCreatorCreationResponseDataSoldInStoresFromJSONTyped(json, false);
}

export function GetCreatorCreationResponseDataSoldInStoresFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCreationResponseDataSoldInStores {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'href': json['href'],
  };
}

export function GetCreatorCreationResponseDataSoldInStoresToJSON(value?: GetCreatorCreationResponseDataSoldInStores | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'href': value.href,
  };
}

