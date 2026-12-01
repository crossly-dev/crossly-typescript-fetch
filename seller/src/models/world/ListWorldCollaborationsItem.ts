import { exists, mapValues } from '../../runtime.ts';
import {
  ListWorldCollaborationsItemInvitedBy,
  ListWorldCollaborationsItemInvitedByFromJSON,
  ListWorldCollaborationsItemInvitedByFromJSONTyped,
  ListWorldCollaborationsItemInvitedByToJSON,
} from './ListWorldCollaborationsItemInvitedBy.ts';
import {
  ListWorldExperiencesItem,
  ListWorldExperiencesItemFromJSON,
  ListWorldExperiencesItemFromJSONTyped,
  ListWorldExperiencesItemToJSON,
} from './ListWorldExperiencesItem.ts';

export interface ListWorldCollaborationsItem {
  experience: ListWorldExperiencesItem;
  role: ListWorldCollaborationsItemRoleEnum;
  status: ListWorldCollaborationsItemStatusEnum;
  invitedBy?: ListWorldCollaborationsItemInvitedBy | null;
  invitedAt: string;
}

export enum ListWorldCollaborationsItemRoleEnum {
  Editor = 'editor',
  Admin = 'admin',
  Scripter = 'scripter',
  Builder = 'builder',
  Tester = 'tester',
  Analyst = 'analyst'
}/**
*/
export enum ListWorldCollaborationsItemStatusEnum {
  Active = 'active',
  Invited = 'invited'
}

export function ListWorldCollaborationsItemFromJSON(json: any): ListWorldCollaborationsItem {
  return ListWorldCollaborationsItemFromJSONTyped(json, false);
}

export function ListWorldCollaborationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCollaborationsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experience': ListWorldExperiencesItemFromJSON(json['experience']),
    'role': json['role'],
    'status': json['status'],
    'invitedBy': !exists(json, 'invitedBy') ? undefined : ListWorldCollaborationsItemInvitedByFromJSON(json['invitedBy']),
    'invitedAt': json['invitedAt'],
  };
}

export function ListWorldCollaborationsItemToJSON(value?: ListWorldCollaborationsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experience': ListWorldExperiencesItemToJSON(value.experience),
    'role': value.role,
    'status': value.status,
    'invitedBy': ListWorldCollaborationsItemInvitedByToJSON(value.invitedBy),
    'invitedAt': value.invitedAt,
  };
}

