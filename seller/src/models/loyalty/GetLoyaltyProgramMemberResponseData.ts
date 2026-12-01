import { exists, mapValues } from '../../runtime.ts';
import {
  GetLoyaltyProgramMemberResponseDataEvents,
  GetLoyaltyProgramMemberResponseDataEventsFromJSON,
  GetLoyaltyProgramMemberResponseDataEventsFromJSONTyped,
  GetLoyaltyProgramMemberResponseDataEventsToJSON,
} from './GetLoyaltyProgramMemberResponseDataEvents.ts';
import {
  GetLoyaltyProgramMemberResponseDataGrants,
  GetLoyaltyProgramMemberResponseDataGrantsFromJSON,
  GetLoyaltyProgramMemberResponseDataGrantsFromJSONTyped,
  GetLoyaltyProgramMemberResponseDataGrantsToJSON,
} from './GetLoyaltyProgramMemberResponseDataGrants.ts';
import {
  GetLoyaltyProgramMemberResponseDataNext,
  GetLoyaltyProgramMemberResponseDataNextFromJSON,
  GetLoyaltyProgramMemberResponseDataNextFromJSONTyped,
  GetLoyaltyProgramMemberResponseDataNextToJSON,
} from './GetLoyaltyProgramMemberResponseDataNext.ts';
import {
  GetLoyaltyProgramMemberResponseDataOverride,
  GetLoyaltyProgramMemberResponseDataOverrideFromJSON,
  GetLoyaltyProgramMemberResponseDataOverrideFromJSONTyped,
  GetLoyaltyProgramMemberResponseDataOverrideToJSON,
} from './GetLoyaltyProgramMemberResponseDataOverride.ts';
import {
  GetLoyaltyProgramMemberResponseDataStanding,
  GetLoyaltyProgramMemberResponseDataStandingFromJSON,
  GetLoyaltyProgramMemberResponseDataStandingFromJSONTyped,
  GetLoyaltyProgramMemberResponseDataStandingToJSON,
} from './GetLoyaltyProgramMemberResponseDataStanding.ts';
import {
  GetLoyaltyProgramMemberResponseDataTier,
  GetLoyaltyProgramMemberResponseDataTierFromJSON,
  GetLoyaltyProgramMemberResponseDataTierFromJSONTyped,
  GetLoyaltyProgramMemberResponseDataTierToJSON,
} from './GetLoyaltyProgramMemberResponseDataTier.ts';

export interface GetLoyaltyProgramMemberResponseData {
  id: string;
  buyerUserId: string;
  joinedAt: string;
  standing: GetLoyaltyProgramMemberResponseDataStanding;
  tier?: GetLoyaltyProgramMemberResponseDataTier | null;
  next?: GetLoyaltyProgramMemberResponseDataNext | null;
  graceUntil?: string | null;
  override?: GetLoyaltyProgramMemberResponseDataOverride | null;
  grants: Array<GetLoyaltyProgramMemberResponseDataGrants>;
  events: Array<GetLoyaltyProgramMemberResponseDataEvents>;
}

export function GetLoyaltyProgramMemberResponseDataFromJSON(json: any): GetLoyaltyProgramMemberResponseData {
  return GetLoyaltyProgramMemberResponseDataFromJSONTyped(json, false);
}

export function GetLoyaltyProgramMemberResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'buyerUserId': json['buyerUserId'],
    'joinedAt': json['joinedAt'],
    'standing': GetLoyaltyProgramMemberResponseDataStandingFromJSON(json['standing']),
    'tier': !exists(json, 'tier') ? undefined : GetLoyaltyProgramMemberResponseDataTierFromJSON(json['tier']),
    'next': !exists(json, 'next') ? undefined : GetLoyaltyProgramMemberResponseDataNextFromJSON(json['next']),
    'graceUntil': !exists(json, 'graceUntil') ? undefined : json['graceUntil'],
    'override': !exists(json, 'override') ? undefined : GetLoyaltyProgramMemberResponseDataOverrideFromJSON(json['override']),
    'grants': ((json['grants'] as Array<any>).map(GetLoyaltyProgramMemberResponseDataGrantsFromJSON)),
    'events': ((json['events'] as Array<any>).map(GetLoyaltyProgramMemberResponseDataEventsFromJSON)),
  };
}

export function GetLoyaltyProgramMemberResponseDataToJSON(value?: GetLoyaltyProgramMemberResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'buyerUserId': value.buyerUserId,
    'joinedAt': value.joinedAt,
    'standing': GetLoyaltyProgramMemberResponseDataStandingToJSON(value.standing),
    'tier': GetLoyaltyProgramMemberResponseDataTierToJSON(value.tier),
    'next': GetLoyaltyProgramMemberResponseDataNextToJSON(value.next),
    'graceUntil': value.graceUntil,
    'override': GetLoyaltyProgramMemberResponseDataOverrideToJSON(value.override),
    'grants': ((value.grants as Array<any>).map(GetLoyaltyProgramMemberResponseDataGrantsToJSON)),
    'events': ((value.events as Array<any>).map(GetLoyaltyProgramMemberResponseDataEventsToJSON)),
  };
}

