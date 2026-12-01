import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldCrewJoinResponseData {
  joined: boolean;
}

export function CreateWorldCrewJoinResponseDataFromJSON(json: any): CreateWorldCrewJoinResponseData {
  return CreateWorldCrewJoinResponseDataFromJSONTyped(json, false);
}

export function CreateWorldCrewJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewJoinResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'joined': json['joined'],
  };
}

export function CreateWorldCrewJoinResponseDataToJSON(value?: CreateWorldCrewJoinResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'joined': value.joined,
  };
}

