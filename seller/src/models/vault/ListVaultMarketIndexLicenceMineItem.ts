import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketIndexLicenceMineItem {
  id: string;
  name: string;
  indexSlugs?: Array<string> | null;
  since: string;
}

export function ListVaultMarketIndexLicenceMineItemFromJSON(json: any): ListVaultMarketIndexLicenceMineItem {
  return ListVaultMarketIndexLicenceMineItemFromJSONTyped(json, false);
}

export function ListVaultMarketIndexLicenceMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexLicenceMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'indexSlugs': !exists(json, 'indexSlugs') ? undefined : json['indexSlugs'],
    'since': json['since'],
  };
}

export function ListVaultMarketIndexLicenceMineItemToJSON(value?: ListVaultMarketIndexLicenceMineItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'indexSlugs': value.indexSlugs,
    'since': value.since,
  };
}

