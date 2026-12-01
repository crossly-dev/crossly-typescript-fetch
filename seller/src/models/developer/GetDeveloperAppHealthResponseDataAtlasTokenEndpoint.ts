import { exists, mapValues } from '../../runtime.ts';
import {
  GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestError,
  GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorFromJSON,
  GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorFromJSONTyped,
  GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorToJSON,
} from './GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestError.ts';

export interface GetDeveloperAppHealthResponseDataAtlasTokenEndpoint {
  days: number;
  calls: number;
  tokenIssuances: number;
  errors: number;
  rateLimited: number;
  /**
   * OAuth errors by code over the window, most frequent first (older errors without a code are `unknown`).
   */
  errorsByCode: Array<{ [key: string]: any; }>;
  latestError?: GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestError | null;
  /**
   * Day by day (UTC, oldest first, as Atlas reports it): requests, errors and the errors by code that day.
   */
  daily: Array<{ [key: string]: any; }>;
}

export function GetDeveloperAppHealthResponseDataAtlasTokenEndpointFromJSON(json: any): GetDeveloperAppHealthResponseDataAtlasTokenEndpoint {
  return GetDeveloperAppHealthResponseDataAtlasTokenEndpointFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataAtlasTokenEndpointFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataAtlasTokenEndpoint {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
    'calls': json['calls'],
    'tokenIssuances': json['tokenIssuances'],
    'errors': json['errors'],
    'rateLimited': json['rateLimited'],
    'errorsByCode': json['errorsByCode'],
    'latestError': !exists(json, 'latestError') ? undefined : GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorFromJSON(json['latestError']),
    'daily': json['daily'],
  };
}

export function GetDeveloperAppHealthResponseDataAtlasTokenEndpointToJSON(value?: GetDeveloperAppHealthResponseDataAtlasTokenEndpoint | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
    'calls': value.calls,
    'tokenIssuances': value.tokenIssuances,
    'errors': value.errors,
    'rateLimited': value.rateLimited,
    'errorsByCode': value.errorsByCode,
    'latestError': GetDeveloperAppHealthResponseDataAtlasTokenEndpointLatestErrorToJSON(value.latestError),
    'daily': value.daily,
  };
}

