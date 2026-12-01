import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceHttpResponseDataLimits {
  maxUrlChars: number;
  maxRequestBytes: number;
  maxResponseBytes: number;
  maxHeaders: number;
  maxHeaderBytes: number;
  timeoutMs: number;
  maxRedirects: number;
  perServerPerMinute: number;
  perExperiencePerMinute: number;
  perExperiencePerDay: number;
}

export function GetWorldExperienceHttpResponseDataLimitsFromJSON(json: any): GetWorldExperienceHttpResponseDataLimits {
  return GetWorldExperienceHttpResponseDataLimitsFromJSONTyped(json, false);
}

export function GetWorldExperienceHttpResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceHttpResponseDataLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxUrlChars': json['maxUrlChars'],
    'maxRequestBytes': json['maxRequestBytes'],
    'maxResponseBytes': json['maxResponseBytes'],
    'maxHeaders': json['maxHeaders'],
    'maxHeaderBytes': json['maxHeaderBytes'],
    'timeoutMs': json['timeoutMs'],
    'maxRedirects': json['maxRedirects'],
    'perServerPerMinute': json['perServerPerMinute'],
    'perExperiencePerMinute': json['perExperiencePerMinute'],
    'perExperiencePerDay': json['perExperiencePerDay'],
  };
}

export function GetWorldExperienceHttpResponseDataLimitsToJSON(value?: GetWorldExperienceHttpResponseDataLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxUrlChars': value.maxUrlChars,
    'maxRequestBytes': value.maxRequestBytes,
    'maxResponseBytes': value.maxResponseBytes,
    'maxHeaders': value.maxHeaders,
    'maxHeaderBytes': value.maxHeaderBytes,
    'timeoutMs': value.timeoutMs,
    'maxRedirects': value.maxRedirects,
    'perServerPerMinute': value.perServerPerMinute,
    'perExperiencePerMinute': value.perExperiencePerMinute,
    'perExperiencePerDay': value.perExperiencePerDay,
  };
}

