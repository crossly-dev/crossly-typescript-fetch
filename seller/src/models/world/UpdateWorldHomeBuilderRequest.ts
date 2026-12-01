import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldHomeBuilderRequest {
  userIds: Array<string>;
}

export function UpdateWorldHomeBuilderRequestFromJSON(json: any): UpdateWorldHomeBuilderRequest {
  return UpdateWorldHomeBuilderRequestFromJSONTyped(json, false);
}

export function UpdateWorldHomeBuilderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldHomeBuilderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userIds': json['userIds'],
  };
}

export function UpdateWorldHomeBuilderRequestToJSON(value?: UpdateWorldHomeBuilderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userIds': value.userIds,
  };
}

