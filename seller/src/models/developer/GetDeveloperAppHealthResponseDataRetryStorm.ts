import { exists, mapValues } from '../../runtime.ts';
/**
 * The worst storm in the last hour, or null.
 */
export interface GetDeveloperAppHealthResponseDataRetryStorm {
  code: string;
  route: string;
  httpStatus: number;
  countLastHour: number;
  perMinute: number;
  /**
   * 5-minute buckets of the last hour it appeared in (of `bucketsTotal`).
   */
  bucketsHit: number;
  bucketsTotal: number;
  firstSeenAt: string;
  lastSeenAt: string;
  advice: string;
}

export function GetDeveloperAppHealthResponseDataRetryStormFromJSON(json: any): GetDeveloperAppHealthResponseDataRetryStorm {
  return GetDeveloperAppHealthResponseDataRetryStormFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataRetryStormFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataRetryStorm {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'route': json['route'],
    'httpStatus': json['httpStatus'],
    'countLastHour': json['countLastHour'],
    'perMinute': json['perMinute'],
    'bucketsHit': json['bucketsHit'],
    'bucketsTotal': json['bucketsTotal'],
    'firstSeenAt': json['firstSeenAt'],
    'lastSeenAt': json['lastSeenAt'],
    'advice': json['advice'],
  };
}

export function GetDeveloperAppHealthResponseDataRetryStormToJSON(value?: GetDeveloperAppHealthResponseDataRetryStorm | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'route': value.route,
    'httpStatus': value.httpStatus,
    'countLastHour': value.countLastHour,
    'perMinute': value.perMinute,
    'bucketsHit': value.bucketsHit,
    'bucketsTotal': value.bucketsTotal,
    'firstSeenAt': value.firstSeenAt,
    'lastSeenAt': value.lastSeenAt,
    'advice': value.advice,
  };
}

