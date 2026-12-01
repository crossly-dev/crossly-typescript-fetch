import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceCollaboratorRequest {
  role: UpdateWorldExperienceCollaboratorRequestRoleEnum;
}

export enum UpdateWorldExperienceCollaboratorRequestRoleEnum {
  Editor = 'editor',
  Admin = 'admin',
  Scripter = 'scripter',
  Builder = 'builder',
  Tester = 'tester',
  Analyst = 'analyst'
}

export function UpdateWorldExperienceCollaboratorRequestFromJSON(json: any): UpdateWorldExperienceCollaboratorRequest {
  return UpdateWorldExperienceCollaboratorRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceCollaboratorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceCollaboratorRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'role': json['role'],
  };
}

export function UpdateWorldExperienceCollaboratorRequestToJSON(value?: UpdateWorldExperienceCollaboratorRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'role': value.role,
  };
}

