import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandingDropsItemConfigAccessModesItem,
  ListBrandingDropsItemConfigAccessModesItemFromJSON,
  ListBrandingDropsItemConfigAccessModesItemFromJSONTyped,
  ListBrandingDropsItemConfigAccessModesItemToJSON,
} from './ListBrandingDropsItemConfigAccessModesItem.ts';
import {
  ListBrandingDropsItemConfigAccessTokenGate,
  ListBrandingDropsItemConfigAccessTokenGateFromJSON,
  ListBrandingDropsItemConfigAccessTokenGateFromJSONTyped,
  ListBrandingDropsItemConfigAccessTokenGateToJSON,
} from './ListBrandingDropsItemConfigAccessTokenGate.ts';

export interface ListBrandingDropsItemConfigAccess {
  modes: Array<ListBrandingDropsItemConfigAccessModesItem>;
  /**
   * Crossly One members and loyalty members with the early_access_drops perk may buy during the countdown.
   */
  earlyAccess: boolean;
  loyaltyTierMin?: string | null;
  tokenGate?: ListBrandingDropsItemConfigAccessTokenGate | null;
  inviteCode?: string | null;
  regionsAllowed?: Array<string> | null;
  regionsBlocked?: Array<string> | null;
}

export function ListBrandingDropsItemConfigAccessFromJSON(json: any): ListBrandingDropsItemConfigAccess {
  return ListBrandingDropsItemConfigAccessFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigAccessFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigAccess {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'modes': ((json['modes'] as Array<any>).map(ListBrandingDropsItemConfigAccessModesItemFromJSON)),
    'earlyAccess': json['earlyAccess'],
    'loyaltyTierMin': !exists(json, 'loyaltyTierMin') ? undefined : json['loyaltyTierMin'],
    'tokenGate': !exists(json, 'tokenGate') ? undefined : ListBrandingDropsItemConfigAccessTokenGateFromJSON(json['tokenGate']),
    'inviteCode': !exists(json, 'inviteCode') ? undefined : json['inviteCode'],
    'regionsAllowed': !exists(json, 'regionsAllowed') ? undefined : json['regionsAllowed'],
    'regionsBlocked': !exists(json, 'regionsBlocked') ? undefined : json['regionsBlocked'],
  };
}

export function ListBrandingDropsItemConfigAccessToJSON(value?: ListBrandingDropsItemConfigAccess | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'modes': ((value.modes as Array<any>).map(ListBrandingDropsItemConfigAccessModesItemToJSON)),
    'earlyAccess': value.earlyAccess,
    'loyaltyTierMin': value.loyaltyTierMin,
    'tokenGate': ListBrandingDropsItemConfigAccessTokenGateToJSON(value.tokenGate),
    'inviteCode': value.inviteCode,
    'regionsAllowed': value.regionsAllowed,
    'regionsBlocked': value.regionsBlocked,
  };
}

