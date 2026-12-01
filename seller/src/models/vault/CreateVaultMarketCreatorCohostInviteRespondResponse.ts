import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketCreatorCohostInviteRespondResponse {
  id: string;
  keyId: string;
  roomId: string;
  status: CreateVaultMarketCreatorCohostInviteRespondResponseStatusEnum;
  note?: string | null;
  invitedAt: string;
  respondedAt?: string | null;
  onShow: boolean;
}

export enum CreateVaultMarketCreatorCohostInviteRespondResponseStatusEnum {
  Accepted = 'accepted',
  Declined = 'declined',
  Withdrawn = 'withdrawn',
  Invited = 'invited'
}

export function CreateVaultMarketCreatorCohostInviteRespondResponseFromJSON(json: any): CreateVaultMarketCreatorCohostInviteRespondResponse {
  return CreateVaultMarketCreatorCohostInviteRespondResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketCreatorCohostInviteRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketCreatorCohostInviteRespondResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'keyId': json['keyId'],
    'roomId': json['roomId'],
    'status': json['status'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'invitedAt': json['invitedAt'],
    'respondedAt': !exists(json, 'respondedAt') ? undefined : json['respondedAt'],
    'onShow': json['onShow'],
  };
}

export function CreateVaultMarketCreatorCohostInviteRespondResponseToJSON(value?: CreateVaultMarketCreatorCohostInviteRespondResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'keyId': value.keyId,
    'roomId': value.roomId,
    'status': value.status,
    'note': value.note,
    'invitedAt': value.invitedAt,
    'respondedAt': value.respondedAt,
    'onShow': value.onShow,
  };
}

