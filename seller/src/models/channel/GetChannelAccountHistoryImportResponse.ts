import { exists, mapValues } from '../../runtime.ts';
export interface GetChannelAccountHistoryImportResponse {
  accountId: string;
  track: GetChannelAccountHistoryImportResponseTrackEnum;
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
  source: GetChannelAccountHistoryImportResponseSourceEnum;
  /**
   * When the account's own choice was saved; null = it has none (source is the fallback or unset).
   */
  setAt?: string | null;
  /**
   * True while this account's one-time backfill has not run: saving a window now runs it.
   */
  backfillPending: boolean;
}

export enum GetChannelAccountHistoryImportResponseTrackEnum {
  Api = 'api',
  Cookie = 'cookie'
}/**
*/
export enum GetChannelAccountHistoryImportResponseSourceEnum {
  Account = 'account',
  UserDefault = 'user_default',
  Inherited = 'inherited',
  Unset = 'unset'
}

export function GetChannelAccountHistoryImportResponseFromJSON(json: any): GetChannelAccountHistoryImportResponse {
  return GetChannelAccountHistoryImportResponseFromJSONTyped(json, false);
}

export function GetChannelAccountHistoryImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetChannelAccountHistoryImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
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

export function GetChannelAccountHistoryImportResponseToJSON(value?: GetChannelAccountHistoryImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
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

