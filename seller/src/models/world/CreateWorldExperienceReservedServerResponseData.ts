import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceReservedServerResponseData {
  id: string;
  code: string;
  placeId: string;
  expiresAt: string;
}

export function CreateWorldExperienceReservedServerResponseDataFromJSON(json: any): CreateWorldExperienceReservedServerResponseData {
  return CreateWorldExperienceReservedServerResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperienceReservedServerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceReservedServerResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'code': json['code'],
    'placeId': json['placeId'],
    'expiresAt': json['expiresAt'],
  };
}

export function CreateWorldExperienceReservedServerResponseDataToJSON(value?: CreateWorldExperienceReservedServerResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'code': value.code,
    'placeId': value.placeId,
    'expiresAt': value.expiresAt,
  };
}

