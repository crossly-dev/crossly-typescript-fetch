import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontBrandKitResponseDataKit,
  GetStorefrontBrandKitResponseDataKitFromJSON,
  GetStorefrontBrandKitResponseDataKitFromJSONTyped,
  GetStorefrontBrandKitResponseDataKitToJSON,
} from './GetStorefrontBrandKitResponseDataKit.ts';

export interface GetStorefrontBrandKitResponseData {
  storefrontId: string;
  kit: GetStorefrontBrandKitResponseDataKit;
  effective: GetStorefrontBrandKitResponseDataKit;
}

export function GetStorefrontBrandKitResponseDataFromJSON(json: any): GetStorefrontBrandKitResponseData {
  return GetStorefrontBrandKitResponseDataFromJSONTyped(json, false);
}

export function GetStorefrontBrandKitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontBrandKitResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': json['storefrontId'],
    'kit': GetStorefrontBrandKitResponseDataKitFromJSON(json['kit']),
    'effective': GetStorefrontBrandKitResponseDataKitFromJSON(json['effective']),
  };
}

export function GetStorefrontBrandKitResponseDataToJSON(value?: GetStorefrontBrandKitResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'kit': GetStorefrontBrandKitResponseDataKitToJSON(value.kit),
    'effective': GetStorefrontBrandKitResponseDataKitToJSON(value.effective),
  };
}

