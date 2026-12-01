import { exists, mapValues } from '../../runtime.ts';
export interface ListSpatialShopAddressesItem {
  street: string;
  name: string;
  index: number;
  address: string;
  label: string;
}

export function ListSpatialShopAddressesItemFromJSON(json: any): ListSpatialShopAddressesItem {
  return ListSpatialShopAddressesItemFromJSONTyped(json, false);
}

export function ListSpatialShopAddressesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSpatialShopAddressesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'street': json['street'],
    'name': json['name'],
    'index': json['index'],
    'address': json['address'],
    'label': json['label'],
  };
}

export function ListSpatialShopAddressesItemToJSON(value?: ListSpatialShopAddressesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'street': value.street,
    'name': value.name,
    'index': value.index,
    'address': value.address,
    'label': value.label,
  };
}

