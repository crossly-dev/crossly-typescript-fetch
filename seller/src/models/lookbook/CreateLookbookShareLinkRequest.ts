import { exists, mapValues } from '../../runtime.ts';
export interface CreateLookbookShareLinkRequest {
  role: CreateLookbookShareLinkRequestRoleEnum;
  label?: string | null;
  ttlHours?: number;
}

export enum CreateLookbookShareLinkRequestRoleEnum {
  View = 'view',
  Comment = 'comment',
  Edit = 'edit'
}

export function CreateLookbookShareLinkRequestFromJSON(json: any): CreateLookbookShareLinkRequest {
  return CreateLookbookShareLinkRequestFromJSONTyped(json, false);
}

export function CreateLookbookShareLinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookShareLinkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'role': json['role'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'ttlHours': !exists(json, 'ttlHours') ? undefined : json['ttlHours'],
  };
}

export function CreateLookbookShareLinkRequestToJSON(value?: CreateLookbookShareLinkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'role': value.role,
    'label': value.label,
    'ttlHours': value.ttlHours,
  };
}

