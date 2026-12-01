import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionAcceptRequest {
  username?: string;
}

export function CreateWorldConventionAcceptRequestFromJSON(json: any): CreateWorldConventionAcceptRequest {
  return CreateWorldConventionAcceptRequestFromJSONTyped(json, false);
}

export function CreateWorldConventionAcceptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionAcceptRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'username': !exists(json, 'username') ? undefined : json['username'],
  };
}

export function CreateWorldConventionAcceptRequestToJSON(value?: CreateWorldConventionAcceptRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'username': value.username,
  };
}

