import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialStreetAdmissionResponseDataToDecide {
  id: string;
  kind: string;
  street: string;
  streetName: string;
  shopName: string;
  shopSlug?: string | null;
  createdAt: string;
}

export function GetSpatialStreetAdmissionResponseDataToDecideFromJSON(json: any): GetSpatialStreetAdmissionResponseDataToDecide {
  return GetSpatialStreetAdmissionResponseDataToDecideFromJSONTyped(json, false);
}

export function GetSpatialStreetAdmissionResponseDataToDecideFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetAdmissionResponseDataToDecide {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'street': json['street'],
    'streetName': json['streetName'],
    'shopName': json['shopName'],
    'shopSlug': !exists(json, 'shopSlug') ? undefined : json['shopSlug'],
    'createdAt': json['createdAt'],
  };
}

export function GetSpatialStreetAdmissionResponseDataToDecideToJSON(value?: GetSpatialStreetAdmissionResponseDataToDecide | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'street': value.street,
    'streetName': value.streetName,
    'shopName': value.shopName,
    'shopSlug': value.shopSlug,
    'createdAt': value.createdAt,
  };
}

