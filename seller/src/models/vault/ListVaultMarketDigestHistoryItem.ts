import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketDigestHistoryItem {
  week: string;
  status: string;
  channels: Array<string>;
  summary?: { [key: string]: any; } | null;
  createdAt: Date;
}

export function ListVaultMarketDigestHistoryItemFromJSON(json: any): ListVaultMarketDigestHistoryItem {
  return ListVaultMarketDigestHistoryItemFromJSONTyped(json, false);
}

export function ListVaultMarketDigestHistoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketDigestHistoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'week': json['week'],
    'status': json['status'],
    'channels': json['channels'],
    'summary': !exists(json, 'summary') ? undefined : json['summary'],
    'createdAt': (new Date(json['createdAt'])),
  };
}

export function ListVaultMarketDigestHistoryItemToJSON(value?: ListVaultMarketDigestHistoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'week': value.week,
    'status': value.status,
    'channels': value.channels,
    'summary': value.summary,
    'createdAt': (value.createdAt.toISOString()),
  };
}

