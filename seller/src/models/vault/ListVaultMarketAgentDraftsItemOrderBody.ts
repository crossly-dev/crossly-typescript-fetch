import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketAgentDraftsItemOrderBody {
  bookKey: string;
  side: ListVaultMarketAgentDraftsItemOrderBodySideEnum;
  type: string;
  tif: string;
  quantity: number;
  limitCents: number;
  funding?: ListVaultMarketAgentDraftsItemOrderBodyFundingEnum;
  stripePaymentMethodId?: string | null;
  clientOrderId: string;
}

export enum ListVaultMarketAgentDraftsItemOrderBodySideEnum {
  Buy = 'buy',
  Sell = 'sell'
}/**
*/
export enum ListVaultMarketAgentDraftsItemOrderBodyFundingEnum {
  Card = 'card',
  Custodian = 'custodian'
}

export function ListVaultMarketAgentDraftsItemOrderBodyFromJSON(json: any): ListVaultMarketAgentDraftsItemOrderBody {
  return ListVaultMarketAgentDraftsItemOrderBodyFromJSONTyped(json, false);
}

export function ListVaultMarketAgentDraftsItemOrderBodyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketAgentDraftsItemOrderBody {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'side': json['side'],
    'type': json['type'],
    'tif': json['tif'],
    'quantity': json['quantity'],
    'limitCents': json['limitCents'],
    'funding': !exists(json, 'funding') ? undefined : json['funding'],
    'stripePaymentMethodId': !exists(json, 'stripePaymentMethodId') ? undefined : json['stripePaymentMethodId'],
    'clientOrderId': json['clientOrderId'],
  };
}

export function ListVaultMarketAgentDraftsItemOrderBodyToJSON(value?: ListVaultMarketAgentDraftsItemOrderBody | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'side': value.side,
    'type': value.type,
    'tif': value.tif,
    'quantity': value.quantity,
    'limitCents': value.limitCents,
    'funding': value.funding,
    'stripePaymentMethodId': value.stripePaymentMethodId,
    'clientOrderId': value.clientOrderId,
  };
}

