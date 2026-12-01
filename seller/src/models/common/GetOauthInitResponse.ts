import { exists, mapValues } from '../../runtime.ts';
export interface GetOauthInitResponse {
  url?: string;
  oneShot?: boolean;
  status?: string;
  /**
   * Where the keys go: a v1 route (cardnexus) or the dashboard's connect dialog.
   */
  connectWith?: string;
  docsUrl?: string;
  message?: string;
}

export function GetOauthInitResponseFromJSON(json: any): GetOauthInitResponse {
  return GetOauthInitResponseFromJSONTyped(json, false);
}

export function GetOauthInitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOauthInitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': !exists(json, 'url') ? undefined : json['url'],
    'oneShot': !exists(json, 'oneShot') ? undefined : json['oneShot'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'connectWith': !exists(json, 'connectWith') ? undefined : json['connectWith'],
    'docsUrl': !exists(json, 'docsUrl') ? undefined : json['docsUrl'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function GetOauthInitResponseToJSON(value?: GetOauthInitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
    'oneShot': value.oneShot,
    'status': value.status,
    'connectWith': value.connectWith,
    'docsUrl': value.docsUrl,
    'message': value.message,
  };
}

