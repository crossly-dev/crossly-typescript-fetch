import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldSpaceRequestByUserIdResponseData,
  CreateWorldSpaceRequestByUserIdResponseDataFromJSON,
  CreateWorldSpaceRequestByUserIdResponseDataFromJSONTyped,
  CreateWorldSpaceRequestByUserIdResponseDataToJSON,
} from './CreateWorldSpaceRequestByUserIdResponseData.ts';

export interface CreateWorldSpaceRequestByUserIdResponse {
  data: CreateWorldSpaceRequestByUserIdResponseData;
}

export function CreateWorldSpaceRequestByUserIdResponseFromJSON(json: any): CreateWorldSpaceRequestByUserIdResponse {
  return CreateWorldSpaceRequestByUserIdResponseFromJSONTyped(json, false);
}

export function CreateWorldSpaceRequestByUserIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRequestByUserIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldSpaceRequestByUserIdResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldSpaceRequestByUserIdResponseToJSON(value?: CreateWorldSpaceRequestByUserIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldSpaceRequestByUserIdResponseDataToJSON(value.data),
  };
}

