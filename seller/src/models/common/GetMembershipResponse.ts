import { exists, mapValues } from '../../runtime.ts';
import {
  GetMembershipResponseBenefits,
  GetMembershipResponseBenefitsFromJSON,
  GetMembershipResponseBenefitsFromJSONTyped,
  GetMembershipResponseBenefitsToJSON,
} from './GetMembershipResponseBenefits.ts';

export interface GetMembershipResponse {
  tier?: GetMembershipResponseTierEnum;
  active: boolean;
  startedAt?: Date | null;
  endsAt?: Date | null;
  benefits?: GetMembershipResponseBenefits | null;
}

export enum GetMembershipResponseTierEnum {
  Pro = 'pro',
  Classic = 'classic'
}

export function GetMembershipResponseFromJSON(json: any): GetMembershipResponse {
  return GetMembershipResponseFromJSONTyped(json, false);
}

export function GetMembershipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMembershipResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'active': json['active'],
    'startedAt': !exists(json, 'startedAt') ? undefined : (json['startedAt'] === null ? null : new Date(json['startedAt'])),
    'endsAt': !exists(json, 'endsAt') ? undefined : (json['endsAt'] === null ? null : new Date(json['endsAt'])),
    'benefits': !exists(json, 'benefits') ? undefined : GetMembershipResponseBenefitsFromJSON(json['benefits']),
  };
}

export function GetMembershipResponseToJSON(value?: GetMembershipResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tier': value.tier,
    'active': value.active,
    'startedAt': value.startedAt === undefined ? undefined : (value.startedAt === null ? null : value.startedAt.toISOString()),
    'endsAt': value.endsAt === undefined ? undefined : (value.endsAt === null ? null : value.endsAt.toISOString()),
    'benefits': GetMembershipResponseBenefitsToJSON(value.benefits),
  };
}

