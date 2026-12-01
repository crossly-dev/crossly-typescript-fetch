import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceInviteResponseData {
  invited: string;
}

export function CreateWorldSpaceInviteResponseDataFromJSON(json: any): CreateWorldSpaceInviteResponseData {
  return CreateWorldSpaceInviteResponseDataFromJSONTyped(json, false);
}

export function CreateWorldSpaceInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceInviteResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'invited': json['invited'],
  };
}

export function CreateWorldSpaceInviteResponseDataToJSON(value?: CreateWorldSpaceInviteResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'invited': value.invited,
  };
}

