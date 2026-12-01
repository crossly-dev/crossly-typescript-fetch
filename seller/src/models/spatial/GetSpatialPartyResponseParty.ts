import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPartyResponsePartyInvites,
  GetSpatialPartyResponsePartyInvitesFromJSON,
  GetSpatialPartyResponsePartyInvitesFromJSONTyped,
  GetSpatialPartyResponsePartyInvitesToJSON,
} from './GetSpatialPartyResponsePartyInvites.ts';
import {
  GetSpatialPartyResponsePartyMembers,
  GetSpatialPartyResponsePartyMembersFromJSON,
  GetSpatialPartyResponsePartyMembersFromJSONTyped,
  GetSpatialPartyResponsePartyMembersToJSON,
} from './GetSpatialPartyResponsePartyMembers.ts';

export interface GetSpatialPartyResponseParty {
  id: string;
  leaderUserId: string;
  createdAt: string;
  members: Array<GetSpatialPartyResponsePartyMembers>;
  /**
   * Pending, unexpired invites this party has out.
   */
  invites: Array<GetSpatialPartyResponsePartyInvites>;
}

export function GetSpatialPartyResponsePartyFromJSON(json: any): GetSpatialPartyResponseParty {
  return GetSpatialPartyResponsePartyFromJSONTyped(json, false);
}

export function GetSpatialPartyResponsePartyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPartyResponseParty {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'leaderUserId': json['leaderUserId'],
    'createdAt': json['createdAt'],
    'members': ((json['members'] as Array<any>).map(GetSpatialPartyResponsePartyMembersFromJSON)),
    'invites': ((json['invites'] as Array<any>).map(GetSpatialPartyResponsePartyInvitesFromJSON)),
  };
}

export function GetSpatialPartyResponsePartyToJSON(value?: GetSpatialPartyResponseParty | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'leaderUserId': value.leaderUserId,
    'createdAt': value.createdAt,
    'members': ((value.members as Array<any>).map(GetSpatialPartyResponsePartyMembersToJSON)),
    'invites': ((value.invites as Array<any>).map(GetSpatialPartyResponsePartyInvitesToJSON)),
  };
}

