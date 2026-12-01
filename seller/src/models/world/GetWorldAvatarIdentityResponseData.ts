import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAvatarIdentityResponseData {
  choice?: GetWorldAvatarIdentityResponseDataChoiceEnum;
}

export enum GetWorldAvatarIdentityResponseDataChoiceEnum {
  Anonymous = 'anonymous',
  Named = 'named'
}

export function GetWorldAvatarIdentityResponseDataFromJSON(json: any): GetWorldAvatarIdentityResponseData {
  return GetWorldAvatarIdentityResponseDataFromJSONTyped(json, false);
}

export function GetWorldAvatarIdentityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarIdentityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'choice': !exists(json, 'choice') ? undefined : json['choice'],
  };
}

export function GetWorldAvatarIdentityResponseDataToJSON(value?: GetWorldAvatarIdentityResponseData | null): any {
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

