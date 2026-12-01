import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketVariantBookResponseDataBids,
  GetMarketVariantBookResponseDataBidsFromJSON,
  GetMarketVariantBookResponseDataBidsFromJSONTyped,
  GetMarketVariantBookResponseDataBidsToJSON,
} from './GetMarketVariantBookResponseDataBids.ts';

export interface GetMarketVariantBookResponseData {
  condition: string;
  gradeKey?: string | null;
  bids: Array<GetMarketVariantBookResponseDataBids>;
  asks: Array<GetMarketVariantBookResponseDataBids>;
}

export function GetMarketVariantBookResponseDataFromJSON(json: any): GetMarketVariantBookResponseData {
  return GetMarketVariantBookResponseDataFromJSONTyped(json, false);
}

export function GetMarketVariantBookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketVariantBookResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'condition': json['condition'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'bids': ((json['bids'] as Array<any>).map(GetMarketVariantBookResponseDataBidsFromJSON)),
    'asks': ((json['asks'] as Array<any>).map(GetMarketVariantBookResponseDataBidsFromJSON)),
  };
}

export function GetMarketVariantBookResponseDataToJSON(value?: GetMarketVariantBookResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'condition': value.condition,
    'gradeKey': value.gradeKey,
    'bids': ((value.bids as Array<any>).map(GetMarketVariantBookResponseDataBidsToJSON)),
    'asks': ((value.asks as Array<any>).map(GetMarketVariantBookResponseDataBidsToJSON)),
  };
}

