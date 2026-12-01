import { exists, mapValues } from '../../runtime.ts';
export interface GetConnectionHealthResponseAccountsLiveness {
  /**
   * The clean "the browser pushed cookies" signal.
   */
  lastBrowserPushAt?: string | null;
  lastBrowserPushAgo: string;
  /**
   * Also stamped by the executor on any successful server-side call, so it
   * is NOT evidence the extension is alive. Exposed for debugging only.
   */
  lastSyncedAt?: string | null;
  /**
   * Last server-exec attempt, success or fail.
   */
  lastUsedAt?: string | null;
  lastUsedAgo: string;
  authFailureStreak: number;
}

export function GetConnectionHealthResponseAccountsLivenessFromJSON(json: any): GetConnectionHealthResponseAccountsLiveness {
  return GetConnectionHealthResponseAccountsLivenessFromJSONTyped(json, false);
}

export function GetConnectionHealthResponseAccountsLivenessFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionHealthResponseAccountsLiveness {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lastBrowserPushAt': !exists(json, 'lastBrowserPushAt') ? undefined : json['lastBrowserPushAt'],
    'lastBrowserPushAgo': json['lastBrowserPushAgo'],
    'lastSyncedAt': !exists(json, 'lastSyncedAt') ? undefined : json['lastSyncedAt'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : json['lastUsedAt'],
    'lastUsedAgo': json['lastUsedAgo'],
    'authFailureStreak': json['authFailureStreak'],
  };
}

export function GetConnectionHealthResponseAccountsLivenessToJSON(value?: GetConnectionHealthResponseAccountsLiveness | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lastBrowserPushAt': value.lastBrowserPushAt,
    'lastBrowserPushAgo': value.lastBrowserPushAgo,
    'lastSyncedAt': value.lastSyncedAt,
    'lastUsedAt': value.lastUsedAt,
    'lastUsedAgo': value.lastUsedAgo,
    'authFailureStreak': value.authFailureStreak,
  };
}

