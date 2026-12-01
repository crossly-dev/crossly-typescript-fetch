import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldAvatarIdentityRequest {
  choice: UpdateWorldAvatarIdentityRequestChoiceEnum;
}

export enum UpdateWorldAvatarIdentityRequestChoiceEnum {
  Anonymous = 'anonymous',
  Named = 'named'
}

export function UpdateWorldAvatarIdentityRequestFromJSON(json: any): UpdateWorldAvatarIdentityRequest {
  return UpdateWorldAvatarIdentityRequestFromJSONTyped(json, false);
}

export function UpdateWorldAvatarIdentityRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarIdentityRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'choice': json['choice'],
  };
}

export function UpdateWorldAvatarIdentityRequestToJSON(value?: UpdateWorldAvatarIdentityRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'choice': value.choice,
  };
}

