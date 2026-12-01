import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerMarketBidResponseData {
  bid: { [key: string]: any; };
  match?: { [key: string]: any; } | null;
}

export function CreateBuyerMarketBidResponseDataFromJSON(json: any): CreateBuyerMarketBidResponseData {
  return CreateBuyerMarketBidResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerMarketBidResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerMarketBidResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bid': json['bid'],
    'match': !exists(json, 'match') ? undefined : json['match'],
  };
}

export function CreateBuyerMarketBidResponseDataToJSON(value?: CreateBuyerMarketBidResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bid': value.bid,
    'match': value.match,
  };
}

