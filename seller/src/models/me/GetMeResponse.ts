import { exists, mapValues } from '../../runtime.ts';
export interface GetMeResponse {
  userId?: string;
  email?: string;
  displayName?: string | null;
  subscriptionTier?: string;
  subscriptionStatus?: string | null;
  patPrefix?: string;
  scopes?: Array<string>;
}

export function GetMeResponseFromJSON(json: any): GetMeResponse {
  return GetMeResponseFromJSONTyped(json, false);
}

export function GetMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'subscriptionTier': !exists(json, 'subscriptionTier') ? undefined : json['subscriptionTier'],
    'subscriptionStatus': !exists(json, 'subscriptionStatus') ? undefined : json['subscriptionStatus'],
    'patPrefix': !exists(json, 'patPrefix') ? undefined : json['patPrefix'],
    'scopes': !exists(json, 'scopes') ? undefined : json['scopes'],
  };
}

export function GetMeResponseToJSON(value?: GetMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'email': value.email,
    'displayName': value.displayName,
    'subscriptionTier': value.subscriptionTier,
    'subscriptionStatus': value.subscriptionStatus,
    'patPrefix': value.patPrefix,
    'scopes': value.scopes,
  };
}

