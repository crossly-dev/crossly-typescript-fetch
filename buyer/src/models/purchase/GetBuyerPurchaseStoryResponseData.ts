import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerPurchaseStoryResponseData {
  id: string;
  story?: string | null;
}

export function GetBuyerPurchaseStoryResponseDataFromJSON(json: any): GetBuyerPurchaseStoryResponseData {
  return GetBuyerPurchaseStoryResponseDataFromJSONTyped(json, false);
}

export function GetBuyerPurchaseStoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseStoryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'story': !exists(json, 'story') ? undefined : json['story'],
  };
}

export function GetBuyerPurchaseStoryResponseDataToJSON(value?: GetBuyerPurchaseStoryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'story': value.story,
  };
}

