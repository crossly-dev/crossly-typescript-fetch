import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageOverviewResponseDataShopAddresses {
  street: string;
  name: string;
  address: string;
  label: string;
}

export function GetWorldManageOverviewResponseDataShopAddressesFromJSON(json: any): GetWorldManageOverviewResponseDataShopAddresses {
  return GetWorldManageOverviewResponseDataShopAddressesFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataShopAddressesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataShopAddresses {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'street': json['street'],
    'name': json['name'],
    'address': json['address'],
    'label': json['label'],
  };
}

export function GetWorldManageOverviewResponseDataShopAddressesToJSON(value?: GetWorldManageOverviewResponseDataShopAddresses | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'street': value.street,
    'name': value.name,
    'address': value.address,
    'label': value.label,
  };
}

