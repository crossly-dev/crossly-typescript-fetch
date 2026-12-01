import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldSpaceInviteResponseData,
  CreateWorldSpaceInviteResponseDataFromJSON,
  CreateWorldSpaceInviteResponseDataFromJSONTyped,
  CreateWorldSpaceInviteResponseDataToJSON,
} from './CreateWorldSpaceInviteResponseData.ts';

export interface CreateWorldSpaceInviteResponse {
  data: CreateWorldSpaceInviteResponseData;
}

export function CreateWorldSpaceInviteResponseFromJSON(json: any): CreateWorldSpaceInviteResponse {
  return CreateWorldSpaceInviteResponseFromJSONTyped(json, false);
}

export function CreateWorldSpaceInviteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceInviteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldSpaceInviteResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldSpaceInviteResponseToJSON(value?: CreateWorldSpaceInviteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldSpaceInviteResponseDataToJSON(value.data),
  };
}

