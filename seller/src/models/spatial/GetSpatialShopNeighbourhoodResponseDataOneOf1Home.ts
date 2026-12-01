import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialShopNeighbourhoodResponseDataOneOf1Home {
  street: string;
  name: string;
  index: number;
  address: string;
  label: string;
}

export function GetSpatialShopNeighbourhoodResponseDataOneOf1HomeFromJSON(json: any): GetSpatialShopNeighbourhoodResponseDataOneOf1Home {
  return GetSpatialShopNeighbourhoodResponseDataOneOf1HomeFromJSONTyped(json, false);
}

export function GetSpatialShopNeighbourhoodResponseDataOneOf1HomeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopNeighbourhoodResponseDataOneOf1Home {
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

export function GetSpatialShopNeighbourhoodResponseDataOneOf1HomeToJSON(value?: GetSpatialShopNeighbourhoodResponseDataOneOf1Home | null): any {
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

