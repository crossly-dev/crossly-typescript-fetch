import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmAuctionQuoteResponseData {
  askBaseUnits: string;
  feeBaseUnits: string;
  netBaseUnits: string;
  decimals: number;
}

export function GetCosmAuctionQuoteResponseDataFromJSON(json: any): GetCosmAuctionQuoteResponseData {
  return GetCosmAuctionQuoteResponseDataFromJSONTyped(json, false);
}

export function GetCosmAuctionQuoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmAuctionQuoteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'askBaseUnits': json['askBaseUnits'],
    'feeBaseUnits': json['feeBaseUnits'],
    'netBaseUnits': json['netBaseUnits'],
    'decimals': json['decimals'],
  };
}

export function GetCosmAuctionQuoteResponseDataToJSON(value?: GetCosmAuctionQuoteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'askBaseUnits': value.askBaseUnits,
    'feeBaseUnits': value.feeBaseUnits,
    'netBaseUnits': value.netBaseUnits,
    'decimals': value.decimals,
  };
}

