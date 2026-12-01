import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldAvatarIdentityResponseData {
  choice: UpdateWorldAvatarIdentityResponseDataChoiceEnum;
  appliesOnNextJoin: boolean;
}

export enum UpdateWorldAvatarIdentityResponseDataChoiceEnum {
  Anonymous = 'anonymous',
  Named = 'named'
}

export function UpdateWorldAvatarIdentityResponseDataFromJSON(json: any): UpdateWorldAvatarIdentityResponseData {
  return UpdateWorldAvatarIdentityResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldAvatarIdentityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAvatarIdentityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'choice': json['choice'],
    'appliesOnNextJoin': json['appliesOnNextJoin'],
  };
}

export function UpdateWorldAvatarIdentityResponseDataToJSON(value?: UpdateWorldAvatarIdentityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'choice': value.choice,
    'appliesOnNextJoin': value.appliesOnNextJoin,
  };
}

