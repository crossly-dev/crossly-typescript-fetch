import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerBreakSpotHoldResponseData {
  heldUntil: string;
  slug?: string | null;
}

export function CreateBuyerBreakSpotHoldResponseDataFromJSON(json: any): CreateBuyerBreakSpotHoldResponseData {
  return CreateBuyerBreakSpotHoldResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerBreakSpotHoldResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBreakSpotHoldResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'heldUntil': json['heldUntil'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
  };
}

export function CreateBuyerBreakSpotHoldResponseDataToJSON(value?: CreateBuyerBreakSpotHoldResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'heldUntil': value.heldUntil,
    'slug': value.slug,
  };
}

