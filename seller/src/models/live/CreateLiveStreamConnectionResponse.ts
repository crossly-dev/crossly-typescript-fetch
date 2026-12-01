import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLiveStreamConnectionResponseData,
  CreateLiveStreamConnectionResponseDataFromJSON,
  CreateLiveStreamConnectionResponseDataFromJSONTyped,
  CreateLiveStreamConnectionResponseDataToJSON,
} from './CreateLiveStreamConnectionResponseData.ts';

export interface CreateLiveStreamConnectionResponse {
  data: CreateLiveStreamConnectionResponseData;
}

export function CreateLiveStreamConnectionResponseFromJSON(json: any): CreateLiveStreamConnectionResponse {
  return CreateLiveStreamConnectionResponseFromJSONTyped(json, false);
}

export function CreateLiveStreamConnectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamConnectionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLiveStreamConnectionResponseDataFromJSON(json['data']),
  };
}

export function CreateLiveStreamConnectionResponseToJSON(value?: CreateLiveStreamConnectionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLiveStreamConnectionResponseDataToJSON(value.data),
  };
}

