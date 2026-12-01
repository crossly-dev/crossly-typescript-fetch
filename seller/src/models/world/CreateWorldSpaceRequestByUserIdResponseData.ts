import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceRequestByUserIdResponseData {
  accepted: boolean;
}

export function CreateWorldSpaceRequestByUserIdResponseDataFromJSON(json: any): CreateWorldSpaceRequestByUserIdResponseData {
  return CreateWorldSpaceRequestByUserIdResponseDataFromJSONTyped(json, false);
}

export function CreateWorldSpaceRequestByUserIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRequestByUserIdResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accepted': json['accepted'],
  };
}

export function CreateWorldSpaceRequestByUserIdResponseDataToJSON(value?: CreateWorldSpaceRequestByUserIdResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accepted': value.accepted,
  };
}

