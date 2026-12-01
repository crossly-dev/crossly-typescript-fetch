import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropPublishResponseDataConfigAccessModesItem,
  CreateBrandingDropPublishResponseDataConfigAccessModesItemFromJSON,
  CreateBrandingDropPublishResponseDataConfigAccessModesItemFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigAccessModesItemToJSON,
} from './CreateBrandingDropPublishResponseDataConfigAccessModesItem.ts';

export interface CreateBrandingDropPublishResponseDataConfigAccess {
  modes: Array<CreateBrandingDropPublishResponseDataConfigAccessModesItem>;
  /**
   * Crossly One members and loyalty members with the early_access_drops perk may buy during the countdown.
   */
  earlyAccess: boolean;
  loyaltyTierMin?: string | null;
  tokenGate?: { [key: string]: any; } | null;
  inviteCode?: string | null;
  regionsAllowed?: Array<string> | null;
  regionsBlocked?: Array<string> | null;
}

export function CreateBrandingDropPublishResponseDataConfigAccessFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigAccess {
  return CreateBrandingDropPublishResponseDataConfigAccessFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigAccessFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigAccess {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'modes': ((json['modes'] as Array<any>).map(CreateBrandingDropPublishResponseDataConfigAccessModesItemFromJSON)),
    'earlyAccess': json['earlyAccess'],
    'loyaltyTierMin': !exists(json, 'loyaltyTierMin') ? undefined : json['loyaltyTierMin'],
    'tokenGate': !exists(json, 'tokenGate') ? undefined : json['tokenGate'],
    'inviteCode': !exists(json, 'inviteCode') ? undefined : json['inviteCode'],
    'regionsAllowed': !exists(json, 'regionsAllowed') ? undefined : json['regionsAllowed'],
    'regionsBlocked': !exists(json, 'regionsBlocked') ? undefined : json['regionsBlocked'],
  };
}

export function CreateBrandingDropPublishResponseDataConfigAccessToJSON(value?: CreateBrandingDropPublishResponseDataConfigAccess | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'modes': ((value.modes as Array<any>).map(CreateBrandingDropPublishResponseDataConfigAccessModesItemToJSON)),
    'earlyAccess': value.earlyAccess,
    'loyaltyTierMin': value.loyaltyTierMin,
    'tokenGate': value.tokenGate,
    'inviteCode': value.inviteCode,
    'regionsAllowed': value.regionsAllowed,
    'regionsBlocked': value.regionsBlocked,
  };
}

