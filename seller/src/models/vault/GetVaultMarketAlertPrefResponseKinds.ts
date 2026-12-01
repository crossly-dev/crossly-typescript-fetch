import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAlertPrefResponseKinds {
  key: GetVaultMarketAlertPrefResponseKindsKeyEnum;
  label: string;
  hint: string;
  critical: boolean;
  nudge: boolean;
}

export enum GetVaultMarketAlertPrefResponseKindsKeyEnum {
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

export function GetVaultMarketAlertPrefResponseKindsFromJSON(json: any): GetVaultMarketAlertPrefResponseKinds {
  return GetVaultMarketAlertPrefResponseKindsFromJSONTyped(json, false);
}

export function GetVaultMarketAlertPrefResponseKindsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAlertPrefResponseKinds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'hint': json['hint'],
    'critical': json['critical'],
    'nudge': json['nudge'],
  };
}

export function GetVaultMarketAlertPrefResponseKindsToJSON(value?: GetVaultMarketAlertPrefResponseKinds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'hint': value.hint,
    'critical': value.critical,
    'nudge': value.nudge,
  };
}

