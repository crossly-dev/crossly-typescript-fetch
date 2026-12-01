import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldContestJoinResponseData,
  CreateWorldContestJoinResponseDataFromJSON,
  CreateWorldContestJoinResponseDataFromJSONTyped,
  CreateWorldContestJoinResponseDataToJSON,
} from './CreateWorldContestJoinResponseData.ts';

export interface CreateWorldContestJoinResponse {
  data: CreateWorldContestJoinResponseData;
}

export function CreateWorldContestJoinResponseFromJSON(json: any): CreateWorldContestJoinResponse {
  return CreateWorldContestJoinResponseFromJSONTyped(json, false);
}

export function CreateWorldContestJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldContestJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldContestJoinResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldContestJoinResponseToJSON(value?: CreateWorldContestJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldContestJoinResponseDataToJSON(value.data),
  };
}

