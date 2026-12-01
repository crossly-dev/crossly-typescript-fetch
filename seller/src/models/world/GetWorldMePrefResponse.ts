import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldMePrefRequest,
  UpdateWorldMePrefRequestFromJSON,
  UpdateWorldMePrefRequestFromJSONTyped,
  UpdateWorldMePrefRequestToJSON,
} from './UpdateWorldMePrefRequest.ts';

export interface GetWorldMePrefResponse {
  data: UpdateWorldMePrefRequest;
}

export function GetWorldMePrefResponseFromJSON(json: any): GetWorldMePrefResponse {
  return GetWorldMePrefResponseFromJSONTyped(json, false);
}

export function GetWorldMePrefResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMePrefResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateWorldMePrefRequestFromJSON(json['data']),
  };
}

export function GetWorldMePrefResponseToJSON(value?: GetWorldMePrefResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateWorldMePrefRequestToJSON(value.data),
  };
}

