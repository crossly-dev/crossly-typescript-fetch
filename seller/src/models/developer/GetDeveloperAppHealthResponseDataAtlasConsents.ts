import { exists, mapValues } from '../../runtime.ts';
export interface GetDeveloperAppHealthResponseDataAtlasConsents {
  /**
   * People who ever authorized the app (active + revoked), within what was read.
   */
  total: number;
  /**
   * Still authorized.
   */
  active: number;
  /**
   * Active consents used in the last 7 days.
   */
  activeLast7d: number;
  /**
   * Per scope: how many active consents include it, most granted first. A count, never who.
   */
  scopes: Array<{ [key: string]: any; }>;
  /**
   * The latest time any consent was used, or null.
   */
  lastUsedAt?: string | null;
  /**
   * More consents exist than were read (CONSENT_PAGES_MAX pages): the counts are a floor.
   */
  truncated: boolean;
}

export function GetDeveloperAppHealthResponseDataAtlasConsentsFromJSON(json: any): GetDeveloperAppHealthResponseDataAtlasConsents {
  return GetDeveloperAppHealthResponseDataAtlasConsentsFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataAtlasConsentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataAtlasConsents {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'total': json['total'],
    'active': json['active'],
    'activeLast7d': json['activeLast7d'],
    'scopes': json['scopes'],
    'lastUsedAt': !exists(json, 'lastUsedAt') ? undefined : json['lastUsedAt'],
    'truncated': json['truncated'],
  };
}

export function GetDeveloperAppHealthResponseDataAtlasConsentsToJSON(value?: GetDeveloperAppHealthResponseDataAtlasConsents | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'total': value.total,
    'active': value.active,
    'activeLast7d': value.activeLast7d,
    'scopes': value.scopes,
    'lastUsedAt': value.lastUsedAt,
    'truncated': value.truncated,
  };
}

