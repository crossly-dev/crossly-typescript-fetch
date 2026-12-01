import { exists, mapValues } from '../../runtime.ts';
/**
 * The show's own promo toggles over the store's defaults (live-promote.ts).
 */
export interface UpdateLiveStreamPromoteRequest {
  story?: boolean | null;
  push?: boolean | null;
  email?: boolean | null;
  shareCard?: boolean | null;
}

export function UpdateLiveStreamPromoteRequestFromJSON(json: any): UpdateLiveStreamPromoteRequest {
  return UpdateLiveStreamPromoteRequestFromJSONTyped(json, false);
}

export function UpdateLiveStreamPromoteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamPromoteRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'story': !exists(json, 'story') ? undefined : json['story'],
    'push': !exists(json, 'push') ? undefined : json['push'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'shareCard': !exists(json, 'shareCard') ? undefined : json['shareCard'],
  };
}

export function UpdateLiveStreamPromoteRequestToJSON(value?: UpdateLiveStreamPromoteRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'story': value.story,
    'push': value.push,
    'email': value.email,
    'shareCard': value.shareCard,
  };
}

