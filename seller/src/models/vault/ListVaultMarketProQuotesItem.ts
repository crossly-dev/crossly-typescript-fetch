import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketProQuotesItem {
  updatedAt: Date;
  userId: string;
  bookKey: string;
  bidOrderId?: string | null;
  askOrderId?: string | null;
  cancelOnDisconnect: boolean;
  heartbeatAt: Date;
}

export function ListVaultMarketProQuotesItemFromJSON(json: any): ListVaultMarketProQuotesItem {
  return ListVaultMarketProQuotesItemFromJSONTyped(json, false);
}

export function ListVaultMarketProQuotesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProQuotesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'bookKey': json['bookKey'],
    'bidOrderId': !exists(json, 'bidOrderId') ? undefined : json['bidOrderId'],
    'askOrderId': !exists(json, 'askOrderId') ? undefined : json['askOrderId'],
    'cancelOnDisconnect': json['cancelOnDisconnect'],
    'heartbeatAt': (new Date(json['heartbeatAt'])),
  };
}

export function ListVaultMarketProQuotesItemToJSON(value?: ListVaultMarketProQuotesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'bookKey': value.bookKey,
    'bidOrderId': value.bidOrderId,
    'askOrderId': value.askOrderId,
    'cancelOnDisconnect': value.cancelOnDisconnect,
    'heartbeatAt': (value.heartbeatAt.toISOString()),
  };
}

