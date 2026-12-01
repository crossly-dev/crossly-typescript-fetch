import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceChatSettingRequest {
  textChat?: boolean;
  filter?: UpdateWorldExperienceChatSettingRequestFilterEnum;
}

export enum UpdateWorldExperienceChatSettingRequestFilterEnum {
  Standard = 'standard',
  Strict = 'strict'
}

export function UpdateWorldExperienceChatSettingRequestFromJSON(json: any): UpdateWorldExperienceChatSettingRequest {
  return UpdateWorldExperienceChatSettingRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceChatSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceChatSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'textChat': !exists(json, 'textChat') ? undefined : json['textChat'],
    'filter': !exists(json, 'filter') ? undefined : json['filter'],
  };
}

export function UpdateWorldExperienceChatSettingRequestToJSON(value?: UpdateWorldExperienceChatSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'textChat': value.textChat,
    'filter': value.filter,
  };
}

