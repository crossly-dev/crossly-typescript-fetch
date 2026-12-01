import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPartyResponsePartyInvites {
  id: string;
  partyId: string;
  inviteeUserId: string;
  inviteeName: string;
  inviterUserId: string;
  inviterName: string;
  status: GetSpatialPartyResponsePartyInvitesStatusEnum;
  expiresAt: string;
}

export enum GetSpatialPartyResponsePartyInvitesStatusEnum {
  Expired = 'expired',
  Pending = 'pending',
  Cancelled = 'cancelled',
  Accepted = 'accepted',
  Declined = 'declined'
}

export function GetSpatialPartyResponsePartyInvitesFromJSON(json: any): GetSpatialPartyResponsePartyInvites {
  return GetSpatialPartyResponsePartyInvitesFromJSONTyped(json, false);
}

export function GetSpatialPartyResponsePartyInvitesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPartyResponsePartyInvites {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'partyId': json['partyId'],
    'inviteeUserId': json['inviteeUserId'],
    'inviteeName': json['inviteeName'],
    'inviterUserId': json['inviterUserId'],
    'inviterName': json['inviterName'],
    'status': json['status'],
    'expiresAt': json['expiresAt'],
  };
}

export function GetSpatialPartyResponsePartyInvitesToJSON(value?: GetSpatialPartyResponsePartyInvites | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'partyId': value.partyId,
    'inviteeUserId': value.inviteeUserId,
    'inviteeName': value.inviteeName,
    'inviterUserId': value.inviterUserId,
    'inviterName': value.inviterName,
    'status': value.status,
    'expiresAt': value.expiresAt,
  };
}

