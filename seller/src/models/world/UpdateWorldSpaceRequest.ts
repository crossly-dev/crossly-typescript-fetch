import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldSpaceRequest {
  name?: string;
  about?: string;
  membership?: UpdateWorldSpaceRequestMembershipEnum;
}

export enum UpdateWorldSpaceRequestMembershipEnum {
  Open = 'open',
  Request = 'request',
  Invite = 'invite'
}

export function UpdateWorldSpaceRequestFromJSON(json: any): UpdateWorldSpaceRequest {
  return UpdateWorldSpaceRequestFromJSONTyped(json, false);
}

export function UpdateWorldSpaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldSpaceRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'about': !exists(json, 'about') ? undefined : json['about'],
    'membership': !exists(json, 'membership') ? undefined : json['membership'],
  };
}

export function UpdateWorldSpaceRequestToJSON(value?: UpdateWorldSpaceRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'about': value.about,
    'membership': value.membership,
  };
}

