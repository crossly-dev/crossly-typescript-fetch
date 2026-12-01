import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateChannelAccountHistoryImportResponseBackfill,
  UpdateChannelAccountHistoryImportResponseBackfillFromJSON,
  UpdateChannelAccountHistoryImportResponseBackfillFromJSONTyped,
  UpdateChannelAccountHistoryImportResponseBackfillToJSON,
} from './UpdateChannelAccountHistoryImportResponseBackfill.ts';

export interface UpdateChannelAccountHistoryImportResponse {
  backfill?: UpdateChannelAccountHistoryImportResponseBackfill | null;
  accountId: string;
  track: UpdateChannelAccountHistoryImportResponseTrackEnum;
  platform: string;
  accountSlot: number;
  label?: string | null;
  /**
   * The effective window: null = All time (or never chosen, see `chosen`), 0 = None, N = the last N days.
   */
  days?: number | null;
  /**
   * false = never chosen for this account (and no legacy global value): nothing imports until the seller picks.
   */
  chosen: boolean;
  source: UpdateChannelAccountHistoryImportResponseSourceEnum;
  /**
   * When the account's own choice was saved; null = it has none (source is the fallback or unset).
   */
  setAt?: string | null;
  /**
   * True while this account's one-time backfill has not run: saving a window now runs it.
   */
  backfillPending: boolean;
}

export enum UpdateChannelAccountHistoryImportResponseTrackEnum {
  Api = 'api',
  Cookie = 'cookie'
}/**
*/
export enum UpdateChannelAccountHistoryImportResponseSourceEnum {
  Account = 'account',
  UserDefault = 'user_default',
  Inherited = 'inherited',
  Unset = 'unset'
}

export function UpdateChannelAccountHistoryImportResponseFromJSON(json: any): UpdateChannelAccountHistoryImportResponse {
  return UpdateChannelAccountHistoryImportResponseFromJSONTyped(json, false);
}

export function UpdateChannelAccountHistoryImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateChannelAccountHistoryImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'backfill': !exists(json, 'backfill') ? undefined : UpdateChannelAccountHistoryImportResponseBackfillFromJSON(json['backfill']),
    'accountId': json['accountId'],
    'track': json['track'],
    'platform': json['platform'],
    'accountSlot': json['accountSlot'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'days': !exists(json, 'days') ? undefined : json['days'],
    'chosen': json['chosen'],
    'source': json['source'],
    'setAt': !exists(json, 'setAt') ? undefined : json['setAt'],
    'backfillPending': json['backfillPending'],
  };
}

export function UpdateChannelAccountHistoryImportResponseToJSON(value?: UpdateChannelAccountHistoryImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'backfill': UpdateChannelAccountHistoryImportResponseBackfillToJSON(value.backfill),
    'accountId': value.accountId,
    'track': value.track,
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'label': value.label,
    'days': value.days,
    'chosen': value.chosen,
    'source': value.source,
    'setAt': value.setAt,
    'backfillPending': value.backfillPending,
  };
}

