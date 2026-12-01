import { exists, mapValues } from '../../runtime.ts';
export interface UrlExpiresInSecondsResponse {
  url: string;
  /**
   * How long the link stays valid. Never store it.
   */
  expiresInSeconds: number;
}

export function UrlExpiresInSecondsResponseFromJSON(json: any): UrlExpiresInSecondsResponse {
  return UrlExpiresInSecondsResponseFromJSONTyped(json, false);
}

export function UrlExpiresInSecondsResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UrlExpiresInSecondsResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
    'expiresInSeconds': json['expiresInSeconds'],
  };
}

export function UrlExpiresInSecondsResponseToJSON(value?: UrlExpiresInSecondsResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'expiresInSeconds': value.expiresInSeconds,
  };
}

