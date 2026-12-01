import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAlertPrefResponseLocked {
  kind: GetVaultMarketAlertPrefResponseLockedKindEnum;
  channel: string;
}

export enum GetVaultMarketAlertPrefResponseLockedKindEnum {
  Fill = 'fill',
  Account = 'account',
  Price = 'price',
  Follow = 'follow',
  Auction = 'auction',
  Prediction = 'prediction',
  OptionExpiry = 'option_expiry',
  MarginCall = 'margin_call',
  Adl = 'adl',
  P2pLoan = 'p2p_loan',
  MarketOpen = 'market_open',
  ReceiptToken = 'receipt_token',
  SetGoal = 'set_goal',
  ShareOffering = 'share_offering',
  ShareVote = 'share_vote',
  OptionSettlement = 'option_settlement',
  PredictionOdds = 'prediction_odds'
}

export function GetVaultMarketAlertPrefResponseLockedFromJSON(json: any): GetVaultMarketAlertPrefResponseLocked {
  return GetVaultMarketAlertPrefResponseLockedFromJSONTyped(json, false);
}

export function GetVaultMarketAlertPrefResponseLockedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAlertPrefResponseLocked {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'channel': json['channel'],
  };
}

export function GetVaultMarketAlertPrefResponseLockedToJSON(value?: GetVaultMarketAlertPrefResponseLocked | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'channel': value.channel,
  };
}

