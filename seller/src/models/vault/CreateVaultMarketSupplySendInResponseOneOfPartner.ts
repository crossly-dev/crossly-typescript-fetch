import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketSupplySendInResponseOneOfPartner {
  id: string;
  shopName: string;
  address?: { [key: string]: any; } | null;
  hours?: { [key: string]: any; } | null;
}

export function CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSON(json: any): CreateVaultMarketSupplySendInResponseOneOfPartner {
  return CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInResponseOneOfPartner {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'shopName': json['shopName'],
    'address': !exists(json, 'address') ? undefined : json['address'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
  };
}

export function CreateVaultMarketSupplySendInResponseOneOfPartnerToJSON(value?: CreateVaultMarketSupplySendInResponseOneOfPartner | null): any {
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
    'hours': value.hours,
  };
}

