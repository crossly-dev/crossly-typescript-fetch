import { exists, mapValues } from '../../runtime.ts';
import {
  StatusResponse,
  StatusResponseFromJSON,
  StatusResponseFromJSONTyped,
  StatusResponseToJSON,
} from '../common/StatusResponse.ts';

export interface CreateWorldSpaceJoinResponse {
  data: StatusResponse;
}

export function CreateWorldSpaceJoinResponseFromJSON(json: any): CreateWorldSpaceJoinResponse {
  return CreateWorldSpaceJoinResponseFromJSONTyped(json, false);
}

export function CreateWorldSpaceJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': StatusResponseFromJSON(json['data']),
  };
}

export function CreateWorldSpaceJoinResponseToJSON(value?: CreateWorldSpaceJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': StatusResponseToJSON(value.data),
  };
}

