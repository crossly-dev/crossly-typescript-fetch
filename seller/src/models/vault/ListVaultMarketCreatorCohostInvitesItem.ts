import { exists, mapValues } from '../../runtime.ts';
import {
  ListVaultMarketCreatorCohostInvitesItemKey,
  ListVaultMarketCreatorCohostInvitesItemKeyFromJSON,
  ListVaultMarketCreatorCohostInvitesItemKeyFromJSONTyped,
  ListVaultMarketCreatorCohostInvitesItemKeyToJSON,
} from './ListVaultMarketCreatorCohostInvitesItemKey.ts';

export interface ListVaultMarketCreatorCohostInvitesItem {
  key: ListVaultMarketCreatorCohostInvitesItemKey;
  guidance: string;
  id: string;
  keyId: string;
  roomId: string;
  status: ListVaultMarketCreatorCohostInvitesItemStatusEnum;
  note?: string | null;
  invitedAt: string;
  respondedAt?: string | null;
  onShow: boolean;
}

export enum ListVaultMarketCreatorCohostInvitesItemStatusEnum {
  Accepted = 'accepted',
  Declined = 'declined',
  Withdrawn = 'withdrawn',
  Invited = 'invited'
}

export function ListVaultMarketCreatorCohostInvitesItemFromJSON(json: any): ListVaultMarketCreatorCohostInvitesItem {
  return ListVaultMarketCreatorCohostInvitesItemFromJSONTyped(json, false);
}

export function ListVaultMarketCreatorCohostInvitesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCreatorCohostInvitesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': ListVaultMarketCreatorCohostInvitesItemKeyFromJSON(json['key']),
    'guidance': json['guidance'],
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

export function ListVaultMarketCreatorCohostInvitesItemToJSON(value?: ListVaultMarketCreatorCohostInvitesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': ListVaultMarketCreatorCohostInvitesItemKeyToJSON(value.key),
    'guidance': value.guidance,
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

