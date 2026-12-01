import { exists, mapValues } from '../../runtime.ts';
/**
 * What the browser itself last reported, when it has reported at all.
 */
export interface GetConnectionHealthResponseAccountsBrowser {
  observations: Array<{ [key: string]: any; }>;
  cookieCount: number;
  extensionVersion?: string | null;
  observedAt: string;
  observedAgo: string;
}

export function GetConnectionHealthResponseAccountsBrowserFromJSON(json: any): GetConnectionHealthResponseAccountsBrowser {
  return GetConnectionHealthResponseAccountsBrowserFromJSONTyped(json, false);
}

export function GetConnectionHealthResponseAccountsBrowserFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionHealthResponseAccountsBrowser {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'observations': json['observations'],
    'cookieCount': json['cookieCount'],
    'extensionVersion': !exists(json, 'extensionVersion') ? undefined : json['extensionVersion'],
    'observedAt': json['observedAt'],
    'observedAgo': json['observedAgo'],
  };
}

export function GetConnectionHealthResponseAccountsBrowserToJSON(value?: GetConnectionHealthResponseAccountsBrowser | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'observations': value.observations,
    'cookieCount': value.cookieCount,
    'extensionVersion': value.extensionVersion,
    'observedAt': value.observedAt,
    'observedAgo': value.observedAgo,
  };
}

