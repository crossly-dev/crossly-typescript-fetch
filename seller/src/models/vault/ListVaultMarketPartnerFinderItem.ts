import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPartnerFinderItem {
  id: string;
  shopName: string;
  address?: { [key: string]: any; } | null;
  postalCode?: string | null;
  website?: string | null;
  hours?: { [key: string]: any; } | null;
  services: Array<string>;
  closeness: number;
}

export function ListVaultMarketPartnerFinderItemFromJSON(json: any): ListVaultMarketPartnerFinderItem {
  return ListVaultMarketPartnerFinderItemFromJSONTyped(json, false);
}

export function ListVaultMarketPartnerFinderItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPartnerFinderItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'shopName': json['shopName'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'postalCode': !exists(json, 'postalCode') ? undefined : json['postalCode'],
    'website': !exists(json, 'website') ? undefined : json['website'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
    'services': json['services'],
    'closeness': json['closeness'],
  };
}

export function ListVaultMarketPartnerFinderItemToJSON(value?: ListVaultMarketPartnerFinderItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'shopName': value.shopName,
    'address': value.address,
    'postalCode': value.postalCode,
    'website': value.website,
    'hours': value.hours,
    'services': value.services,
    'closeness': value.closeness,
  };
}

