import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLiveStreamPromoteSettingRequest {
  story?: boolean;
  push?: boolean;
  email?: boolean;
  shareCard?: boolean;
  emailLookbookId?: string | null;
  emailFooterAddress?: string | null;
}

export function UpdateLiveStreamPromoteSettingRequestFromJSON(json: any): UpdateLiveStreamPromoteSettingRequest {
  return UpdateLiveStreamPromoteSettingRequestFromJSONTyped(json, false);
}

export function UpdateLiveStreamPromoteSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamPromoteSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'story': !exists(json, 'story') ? undefined : json['story'],
    'push': !exists(json, 'push') ? undefined : json['push'],
    'email': !exists(json, 'email') ? undefined : json['email'],
    'shareCard': !exists(json, 'shareCard') ? undefined : json['shareCard'],
    'emailLookbookId': !exists(json, 'emailLookbookId') ? undefined : json['emailLookbookId'],
    'emailFooterAddress': !exists(json, 'emailFooterAddress') ? undefined : json['emailFooterAddress'],
  };
}

export function UpdateLiveStreamPromoteSettingRequestToJSON(value?: UpdateLiveStreamPromoteSettingRequest | null): any {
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
    'emailLookbookId': value.emailLookbookId,
    'emailFooterAddress': value.emailFooterAddress,
  };
}

