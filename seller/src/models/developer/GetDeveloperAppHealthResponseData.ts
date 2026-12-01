import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppHealthResponseDataAtlas,
  GetDeveloperAppHealthResponseDataAtlasFromJSON,
  GetDeveloperAppHealthResponseDataAtlasFromJSONTyped,
  GetDeveloperAppHealthResponseDataAtlasToJSON,
} from './GetDeveloperAppHealthResponseDataAtlas.ts';
import {
  GetDeveloperAppHealthResponseDataLast24h,
  GetDeveloperAppHealthResponseDataLast24hFromJSON,
  GetDeveloperAppHealthResponseDataLast24hFromJSONTyped,
  GetDeveloperAppHealthResponseDataLast24hToJSON,
} from './GetDeveloperAppHealthResponseDataLast24h.ts';
import {
  GetDeveloperAppHealthResponseDataRecentFailures,
  GetDeveloperAppHealthResponseDataRecentFailuresFromJSON,
  GetDeveloperAppHealthResponseDataRecentFailuresFromJSONTyped,
  GetDeveloperAppHealthResponseDataRecentFailuresToJSON,
} from './GetDeveloperAppHealthResponseDataRecentFailures.ts';
import {
  GetDeveloperAppHealthResponseDataRetryStorm,
  GetDeveloperAppHealthResponseDataRetryStormFromJSON,
  GetDeveloperAppHealthResponseDataRetryStormFromJSONTyped,
  GetDeveloperAppHealthResponseDataRetryStormToJSON,
} from './GetDeveloperAppHealthResponseDataRetryStorm.ts';
import {
  GetDeveloperAppHealthResponseDataTopErrors,
  GetDeveloperAppHealthResponseDataTopErrorsFromJSON,
  GetDeveloperAppHealthResponseDataTopErrorsFromJSONTyped,
  GetDeveloperAppHealthResponseDataTopErrorsToJSON,
} from './GetDeveloperAppHealthResponseDataTopErrors.ts';

export interface GetDeveloperAppHealthResponseData {
  appId: string;
  generatedAt: string;
  /**
   * What the numbers count (write requests; reads are not recorded per request).
   */
  coverage: string;
  last24h: GetDeveloperAppHealthResponseDataLast24h;
  last7d: GetDeveloperAppHealthResponseDataLast24h;
  topErrors: Array<GetDeveloperAppHealthResponseDataTopErrors>;
  retryStorm?: GetDeveloperAppHealthResponseDataRetryStorm | null;
  recentFailures: Array<GetDeveloperAppHealthResponseDataRecentFailures>;
  atlas?: GetDeveloperAppHealthResponseDataAtlas | null;
  atlasNote?: string | null;
  privacy: string;
}

export function GetDeveloperAppHealthResponseDataFromJSON(json: any): GetDeveloperAppHealthResponseData {
  return GetDeveloperAppHealthResponseDataFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appId': json['appId'],
    'generatedAt': json['generatedAt'],
    'coverage': json['coverage'],
    'last24h': GetDeveloperAppHealthResponseDataLast24hFromJSON(json['last24h']),
    'last7d': GetDeveloperAppHealthResponseDataLast24hFromJSON(json['last7d']),
    'topErrors': ((json['topErrors'] as Array<any>).map(GetDeveloperAppHealthResponseDataTopErrorsFromJSON)),
    'retryStorm': !exists(json, 'retryStorm') ? undefined : GetDeveloperAppHealthResponseDataRetryStormFromJSON(json['retryStorm']),
    'recentFailures': ((json['recentFailures'] as Array<any>).map(GetDeveloperAppHealthResponseDataRecentFailuresFromJSON)),
    'atlas': !exists(json, 'atlas') ? undefined : GetDeveloperAppHealthResponseDataAtlasFromJSON(json['atlas']),
    'atlasNote': !exists(json, 'atlasNote') ? undefined : json['atlasNote'],
    'privacy': json['privacy'],
  };
}

export function GetDeveloperAppHealthResponseDataToJSON(value?: GetDeveloperAppHealthResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appId': value.appId,
    'generatedAt': value.generatedAt,
    'coverage': value.coverage,
    'last24h': GetDeveloperAppHealthResponseDataLast24hToJSON(value.last24h),
    'last7d': GetDeveloperAppHealthResponseDataLast24hToJSON(value.last7d),
    'topErrors': ((value.topErrors as Array<any>).map(GetDeveloperAppHealthResponseDataTopErrorsToJSON)),
    'retryStorm': GetDeveloperAppHealthResponseDataRetryStormToJSON(value.retryStorm),
    'recentFailures': ((value.recentFailures as Array<any>).map(GetDeveloperAppHealthResponseDataRecentFailuresToJSON)),
    'atlas': GetDeveloperAppHealthResponseDataAtlasToJSON(value.atlas),
    'atlasNote': value.atlasNote,
    'privacy': value.privacy,
  };
}

