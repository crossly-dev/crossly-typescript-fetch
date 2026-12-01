import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceCollaboratorResponseData {
  userId: string;
  handle?: string | null;
  displayName?: string | null;
  avatarUrl?: string | null;
  role: CreateWorldExperienceCollaboratorResponseDataRoleEnum;
  status: CreateWorldExperienceCollaboratorResponseDataStatusEnum;
  invitedAt?: string | null;
  acceptedAt?: string | null;
}

export enum CreateWorldExperienceCollaboratorResponseDataRoleEnum {
  Owner = 'owner',
  Editor = 'editor',
  Admin = 'admin',
  Scripter = 'scripter',
  Builder = 'builder',
  Tester = 'tester',
  Analyst = 'analyst'
}/**
*/
export enum CreateWorldExperienceCollaboratorResponseDataStatusEnum {
  Active = 'active',
  Invited = 'invited'
}

export function CreateWorldExperienceCollaboratorResponseDataFromJSON(json: any): CreateWorldExperienceCollaboratorResponseData {
  return CreateWorldExperienceCollaboratorResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceCollaboratorResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceCollaboratorResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'avatarUrl': !exists(json, 'avatarUrl') ? undefined : json['avatarUrl'],
    'role': json['role'],
    'status': json['status'],
    'invitedAt': !exists(json, 'invitedAt') ? undefined : json['invitedAt'],
    'acceptedAt': !exists(json, 'acceptedAt') ? undefined : json['acceptedAt'],
  };
}

export function CreateWorldExperienceCollaboratorResponseDataToJSON(value?: CreateWorldExperienceCollaboratorResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'handle': value.handle,
    'displayName': value.displayName,
    'avatarUrl': value.avatarUrl,
    'role': value.role,
    'status': value.status,
    'invitedAt': value.invitedAt,
    'acceptedAt': value.acceptedAt,
  };
}

