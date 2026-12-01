import { exists, mapValues } from '../../runtime.ts';
import {
  GetConnectionEmailResponseDataStats,
  GetConnectionEmailResponseDataStatsFromJSON,
  GetConnectionEmailResponseDataStatsFromJSONTyped,
  GetConnectionEmailResponseDataStatsToJSON,
} from './GetConnectionEmailResponseDataStats.ts';
import {
  ListConnectionEmailItem,
  ListConnectionEmailItemFromJSON,
  ListConnectionEmailItemFromJSONTyped,
  ListConnectionEmailItemToJSON,
} from './ListConnectionEmailItem.ts';

export interface GetConnectionEmailResponseData {
  mailbox: ListConnectionEmailItem;
  stats: GetConnectionEmailResponseDataStats;
}

export function GetConnectionEmailResponseDataFromJSON(json: any): GetConnectionEmailResponseData {
  return GetConnectionEmailResponseDataFromJSONTyped(json, false);
}

export function GetConnectionEmailResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionEmailResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mailbox': ListConnectionEmailItemFromJSON(json['mailbox']),
    'stats': GetConnectionEmailResponseDataStatsFromJSON(json['stats']),
  };
}

export function GetConnectionEmailResponseDataToJSON(value?: GetConnectionEmailResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mailbox': ListConnectionEmailItemToJSON(value.mailbox),
    'stats': GetConnectionEmailResponseDataStatsToJSON(value.stats),
  };
}

