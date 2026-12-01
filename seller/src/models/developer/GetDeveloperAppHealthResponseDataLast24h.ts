import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppHealthResponseDataLast24hByClass,
  GetDeveloperAppHealthResponseDataLast24hByClassFromJSON,
  GetDeveloperAppHealthResponseDataLast24hByClassFromJSONTyped,
  GetDeveloperAppHealthResponseDataLast24hByClassToJSON,
} from './GetDeveloperAppHealthResponseDataLast24hByClass.ts';

export interface GetDeveloperAppHealthResponseDataLast24h {
  total: number;
  byClass: GetDeveloperAppHealthResponseDataLast24hByClass;
  /**
   * Failures (4xx + 5xx).
   */
  failed: number;
  /**
   * failed / total, 0..1, 0 when there were none.
   */
  errorRate: number;
  /**
   * 429s, including Crossly's `retry_storm` refusals.
   */
  rateLimited: number;
  /**
   * 402s: a seller at a plan limit (`plan_limit_reached`).
   */
  planLimited: number;
}

export function GetDeveloperAppHealthResponseDataLast24hFromJSON(json: any): GetDeveloperAppHealthResponseDataLast24h {
  return GetDeveloperAppHealthResponseDataLast24hFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataLast24hFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataLast24h {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'total': json['total'],
    'byClass': GetDeveloperAppHealthResponseDataLast24hByClassFromJSON(json['byClass']),
    'failed': json['failed'],
    'errorRate': json['errorRate'],
    'rateLimited': json['rateLimited'],
    'planLimited': json['planLimited'],
  };
}

export function GetDeveloperAppHealthResponseDataLast24hToJSON(value?: GetDeveloperAppHealthResponseDataLast24h | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'total': value.total,
    'byClass': GetDeveloperAppHealthResponseDataLast24hByClassToJSON(value.byClass),
    'failed': value.failed,
    'errorRate': value.errorRate,
    'rateLimited': value.rateLimited,
    'planLimited': value.planLimited,
  };
}

