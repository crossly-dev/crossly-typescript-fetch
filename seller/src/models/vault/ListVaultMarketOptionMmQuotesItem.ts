import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOptionMmQuotesItem {
  contractId: string;
  bidOrderId?: string | null;
  askOrderId?: string | null;
  cancelOnDisconnect: boolean;
  heartbeatAt: string;
}

export function ListVaultMarketOptionMmQuotesItemFromJSON(json: any): ListVaultMarketOptionMmQuotesItem {
  return ListVaultMarketOptionMmQuotesItemFromJSONTyped(json, false);
}

export function ListVaultMarketOptionMmQuotesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionMmQuotesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contractId': json['contractId'],
    'bidOrderId': !exists(json, 'bidOrderId') ? undefined : json['bidOrderId'],
    'askOrderId': !exists(json, 'askOrderId') ? undefined : json['askOrderId'],
    'cancelOnDisconnect': json['cancelOnDisconnect'],
    'heartbeatAt': json['heartbeatAt'],
  };
}

export function ListVaultMarketOptionMmQuotesItemToJSON(value?: ListVaultMarketOptionMmQuotesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contractId': value.contractId,
    'bidOrderId': value.bidOrderId,
    'askOrderId': value.askOrderId,
    'cancelOnDisconnect': value.cancelOnDisconnect,
    'heartbeatAt': value.heartbeatAt,
  };
}

