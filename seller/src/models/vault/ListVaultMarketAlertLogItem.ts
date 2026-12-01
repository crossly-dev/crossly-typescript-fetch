import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketAlertLogItem {
  id: string;
  kind: ListVaultMarketAlertLogItemKindEnum;
  label: string;
  title: string;
  body?: string | null;
  href?: string | null;
  sent: Array<string>;
  held: Array<string>;
  emailState?: string | null;
  createdAt: string;
}

export enum ListVaultMarketAlertLogItemKindEnum {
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

export function ListVaultMarketAlertLogItemFromJSON(json: any): ListVaultMarketAlertLogItem {
  return ListVaultMarketAlertLogItemFromJSONTyped(json, false);
}

export function ListVaultMarketAlertLogItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAlertLogItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'label': json['label'],
    'title': json['title'],
    'body': !exists(json, 'body') ? undefined : json['body'],
    'href': !exists(json, 'href') ? undefined : json['href'],
    'sent': json['sent'],
    'held': json['held'],
    'emailState': !exists(json, 'emailState') ? undefined : json['emailState'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketAlertLogItemToJSON(value?: ListVaultMarketAlertLogItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'label': value.label,
    'title': value.title,
    'body': value.body,
    'href': value.href,
    'sent': value.sent,
    'held': value.held,
    'emailState': value.emailState,
    'createdAt': value.createdAt,
  };
}

