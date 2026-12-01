import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamPromoteResponseDataAutopilot,
  GetLiveStreamPromoteResponseDataAutopilotFromJSON,
  GetLiveStreamPromoteResponseDataAutopilotFromJSONTyped,
  GetLiveStreamPromoteResponseDataAutopilotToJSON,
} from './GetLiveStreamPromoteResponseDataAutopilot.ts';

export interface GetLiveStreamPromoteSettingResponseData {
  storefrontId: string;
  /**
   * The lookbook the subscriber email features; null = email cannot send yet.
   */
  emailLookbookId?: string | null;
  emailFooterAddress?: string | null;
  /**
   * Whether a subscriber email can actually go out (a lookbook and a footer are set).
   */
  emailReady: boolean;
  updatedAt?: string | null;
  autopilot?: GetLiveStreamPromoteResponseDataAutopilot | null;
  story: boolean;
  push: boolean;
  email: boolean;
  shareCard: boolean;
}

export function GetLiveStreamPromoteSettingResponseDataFromJSON(json: any): GetLiveStreamPromoteSettingResponseData {
  return GetLiveStreamPromoteSettingResponseDataFromJSONTyped(json, false);
}

export function GetLiveStreamPromoteSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteSettingResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'storefrontId': json['storefrontId'],
    'emailLookbookId': !exists(json, 'emailLookbookId') ? undefined : json['emailLookbookId'],
    'emailFooterAddress': !exists(json, 'emailFooterAddress') ? undefined : json['emailFooterAddress'],
    'emailReady': json['emailReady'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
    'autopilot': !exists(json, 'autopilot') ? undefined : GetLiveStreamPromoteResponseDataAutopilotFromJSON(json['autopilot']),
    'story': json['story'],
    'push': json['push'],
    'email': json['email'],
    'shareCard': json['shareCard'],
  };
}

export function GetLiveStreamPromoteSettingResponseDataToJSON(value?: GetLiveStreamPromoteSettingResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'storefrontId': value.storefrontId,
    'emailLookbookId': value.emailLookbookId,
    'emailFooterAddress': value.emailFooterAddress,
    'emailReady': value.emailReady,
    'updatedAt': value.updatedAt,
    'autopilot': GetLiveStreamPromoteResponseDataAutopilotToJSON(value.autopilot),
    'story': value.story,
    'push': value.push,
    'email': value.email,
    'shareCard': value.shareCard,
  };
}

