import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionQuoteResponse {
  marketId: string;
  venue: GetVaultMarketPredictionQuoteResponseVenueEnum;
  action: GetVaultMarketPredictionQuoteResponseActionEnum;
  bookSide: GetVaultMarketPredictionQuoteResponseBookSideEnum;
  limitCents: number;
  fillableNow: number;
  averagePriceCents?: number | null;
  costCents: number;
  estimatedFeeCents: number;
  lockCents: number;
  maxPayoutCents: number;
  reduceOnly: boolean;
  playMoney: boolean;
  risk: string;
}

export enum GetVaultMarketPredictionQuoteResponseVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}/**
*/
export enum GetVaultMarketPredictionQuoteResponseActionEnum {
  SellYes = 'sell_yes',
  SellNo = 'sell_no',
  BuyYes = 'buy_yes',
  BuyNo = 'buy_no'
}/**
*/
export enum GetVaultMarketPredictionQuoteResponseBookSideEnum {
  No = 'no',
  Yes = 'yes'
}

export function GetVaultMarketPredictionQuoteResponseFromJSON(json: any): GetVaultMarketPredictionQuoteResponse {
  return GetVaultMarketPredictionQuoteResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketId': json['marketId'],
    'venue': json['venue'],
    'action': json['action'],
    'bookSide': json['bookSide'],
    'limitCents': json['limitCents'],
    'fillableNow': json['fillableNow'],
    'averagePriceCents': !exists(json, 'averagePriceCents') ? undefined : json['averagePriceCents'],
    'costCents': json['costCents'],
    'estimatedFeeCents': json['estimatedFeeCents'],
    'lockCents': json['lockCents'],
    'maxPayoutCents': json['maxPayoutCents'],
    'reduceOnly': json['reduceOnly'],
    'playMoney': json['playMoney'],
    'risk': json['risk'],
  };
}

export function GetVaultMarketPredictionQuoteResponseToJSON(value?: GetVaultMarketPredictionQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketId': value.marketId,
    'venue': value.venue,
    'action': value.action,
    'bookSide': value.bookSide,
    'limitCents': value.limitCents,
    'fillableNow': value.fillableNow,
    'averagePriceCents': value.averagePriceCents,
    'costCents': value.costCents,
    'estimatedFeeCents': value.estimatedFeeCents,
    'lockCents': value.lockCents,
    'maxPayoutCents': value.maxPayoutCents,
    'reduceOnly': value.reduceOnly,
    'playMoney': value.playMoney,
    'risk': value.risk,
  };
}

