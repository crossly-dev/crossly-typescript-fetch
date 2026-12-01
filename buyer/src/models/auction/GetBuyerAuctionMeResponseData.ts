import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerAuctionMeResponseData {
  bidding: boolean;
  myMaxCents?: number | null;
  leading?: boolean | null;
  won?: boolean | null;
  /**
   * Won, and the charge at close did not go through — call pay.
   */
  needsPayment?: boolean | null;
}

export function GetBuyerAuctionMeResponseDataFromJSON(json: any): GetBuyerAuctionMeResponseData {
  return GetBuyerAuctionMeResponseDataFromJSONTyped(json, false);
}

export function GetBuyerAuctionMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerAuctionMeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bidding': json['bidding'],
    'myMaxCents': !exists(json, 'myMaxCents') ? undefined : json['myMaxCents'],
    'leading': !exists(json, 'leading') ? undefined : json['leading'],
    'won': !exists(json, 'won') ? undefined : json['won'],
    'needsPayment': !exists(json, 'needsPayment') ? undefined : json['needsPayment'],
  };
}

export function GetBuyerAuctionMeResponseDataToJSON(value?: GetBuyerAuctionMeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bidding': value.bidding,
    'myMaxCents': value.myMaxCents,
    'leading': value.leading,
    'won': value.won,
    'needsPayment': value.needsPayment,
  };
}

