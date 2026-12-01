import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketAlertPrefTestResponsePlan,
  CreateVaultMarketAlertPrefTestResponsePlanFromJSON,
  CreateVaultMarketAlertPrefTestResponsePlanFromJSONTyped,
  CreateVaultMarketAlertPrefTestResponsePlanToJSON,
} from './CreateVaultMarketAlertPrefTestResponsePlan.ts';

export interface CreateVaultMarketAlertPrefTestResponse {
  sent: boolean;
  kind: CreateVaultMarketAlertPrefTestResponseKindEnum;
  plan: CreateVaultMarketAlertPrefTestResponsePlan;
}

export enum CreateVaultMarketAlertPrefTestResponseKindEnum {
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

export function CreateVaultMarketAlertPrefTestResponseFromJSON(json: any): CreateVaultMarketAlertPrefTestResponse {
  return CreateVaultMarketAlertPrefTestResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketAlertPrefTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAlertPrefTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sent': json['sent'],
    'kind': json['kind'],
    'plan': CreateVaultMarketAlertPrefTestResponsePlanFromJSON(json['plan']),
  };
}

export function CreateVaultMarketAlertPrefTestResponseToJSON(value?: CreateVaultMarketAlertPrefTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sent': value.sent,
    'kind': value.kind,
    'plan': CreateVaultMarketAlertPrefTestResponsePlanToJSON(value.plan),
  };
}

