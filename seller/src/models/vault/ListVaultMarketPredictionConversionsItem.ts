import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketPredictionConversionsItem {
  id: string;
  eventId: string;
  venue: ListVaultMarketPredictionConversionsItemVenueEnum;
  playMoney: boolean;
  kind: ListVaultMarketPredictionConversionsItemKindEnum;
  sets: number;
  fromMarketId?: string | null;
  cashCents: number;
  lockCents: number;
  realizedCents: number;
  status: string;
  reason?: string | null;
  createdAt: string;
  doneAt?: string | null;
}

export enum ListVaultMarketPredictionConversionsItemVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}/**
*/
export enum ListVaultMarketPredictionConversionsItemKindEnum {
  Split = 'split',
  Merge = 'merge',
  Convert = 'convert'
}

export function ListVaultMarketPredictionConversionsItemFromJSON(json: any): ListVaultMarketPredictionConversionsItem {
  return ListVaultMarketPredictionConversionsItemFromJSONTyped(json, false);
}

export function ListVaultMarketPredictionConversionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionConversionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'eventId': json['eventId'],
    'venue': json['venue'],
    'playMoney': json['playMoney'],
    'kind': json['kind'],
    'sets': json['sets'],
    'fromMarketId': !exists(json, 'fromMarketId') ? undefined : json['fromMarketId'],
    'cashCents': json['cashCents'],
    'lockCents': json['lockCents'],
    'realizedCents': json['realizedCents'],
    'status': json['status'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'createdAt': json['createdAt'],
    'doneAt': !exists(json, 'doneAt') ? undefined : json['doneAt'],
  };
}

export function ListVaultMarketPredictionConversionsItemToJSON(value?: ListVaultMarketPredictionConversionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'eventId': value.eventId,
    'venue': value.venue,
    'playMoney': value.playMoney,
    'kind': value.kind,
    'sets': value.sets,
    'fromMarketId': value.fromMarketId,
    'cashCents': value.cashCents,
    'lockCents': value.lockCents,
    'realizedCents': value.realizedCents,
    'status': value.status,
    'reason': value.reason,
    'createdAt': value.createdAt,
    'doneAt': value.doneAt,
  };
}

