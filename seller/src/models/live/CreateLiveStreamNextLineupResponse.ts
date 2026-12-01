import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLiveStreamNextLineupResponseData,
  CreateLiveStreamNextLineupResponseDataFromJSON,
  CreateLiveStreamNextLineupResponseDataFromJSONTyped,
  CreateLiveStreamNextLineupResponseDataToJSON,
} from './CreateLiveStreamNextLineupResponseData.ts';

export interface CreateLiveStreamNextLineupResponse {
  data: CreateLiveStreamNextLineupResponseData;
}

export function CreateLiveStreamNextLineupResponseFromJSON(json: any): CreateLiveStreamNextLineupResponse {
  return CreateLiveStreamNextLineupResponseFromJSONTyped(json, false);
}

export function CreateLiveStreamNextLineupResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamNextLineupResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateLiveStreamNextLineupResponseDataFromJSON(json['data']),
  };
}

export function CreateLiveStreamNextLineupResponseToJSON(value?: CreateLiveStreamNextLineupResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateLiveStreamNextLineupResponseDataToJSON(value.data),
  };
}

