import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldCrewResponseData {
  id: string;
  code: string;
}

export function CreateWorldCrewResponseDataFromJSON(json: any): CreateWorldCrewResponseData {
  return CreateWorldCrewResponseDataFromJSONTyped(json, false);
}

export function CreateWorldCrewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldCrewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
  };
}

export function CreateWorldCrewResponseDataToJSON(value?: CreateWorldCrewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
  };
}

