import { exists, mapValues } from '../../runtime.ts';
export interface GetConnectionEmailResponseDataStats {
  /**
   * Marketplace emails picked up in the last 7 days.
   */
  last7d: number;
  /**
   * Of those, recognised by a template.
   */
  matched7d: number;
  /**
   * Waiting on the seller's confirmation, any age.
   */
  waiting: number;
  lastEmailAt?: string | null;
}

export function GetConnectionEmailResponseDataStatsFromJSON(json: any): GetConnectionEmailResponseDataStats {
  return GetConnectionEmailResponseDataStatsFromJSONTyped(json, false);
}

export function GetConnectionEmailResponseDataStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionEmailResponseDataStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'last7d': json['last7d'],
    'matched7d': json['matched7d'],
    'waiting': json['waiting'],
    'lastEmailAt': !exists(json, 'lastEmailAt') ? undefined : json['lastEmailAt'],
  };
}

export function GetConnectionEmailResponseDataStatsToJSON(value?: GetConnectionEmailResponseDataStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'last7d': value.last7d,
    'matched7d': value.matched7d,
    'waiting': value.waiting,
    'lastEmailAt': value.lastEmailAt,
  };
}

