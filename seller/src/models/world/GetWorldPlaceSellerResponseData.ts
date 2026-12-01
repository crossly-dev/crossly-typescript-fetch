import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldPlaceSellerResponseData {
  username: string;
  name?: string | null;
}

export function GetWorldPlaceSellerResponseDataFromJSON(json: any): GetWorldPlaceSellerResponseData {
  return GetWorldPlaceSellerResponseDataFromJSONTyped(json, false);
}

export function GetWorldPlaceSellerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceSellerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': json['username'],
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function GetWorldPlaceSellerResponseDataToJSON(value?: GetWorldPlaceSellerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
    'name': value.name,
  };
}

