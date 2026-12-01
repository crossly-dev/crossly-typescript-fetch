import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventRulePlaceResponseData,
  CreateDetectedEventRulePlaceResponseDataFromJSON,
  CreateDetectedEventRulePlaceResponseDataFromJSONTyped,
  CreateDetectedEventRulePlaceResponseDataToJSON,
} from './CreateDetectedEventRulePlaceResponseData.ts';

export interface CreateDetectedEventRulePlaceResponse {
  data: CreateDetectedEventRulePlaceResponseData;
}

export function CreateDetectedEventRulePlaceResponseFromJSON(json: any): CreateDetectedEventRulePlaceResponse {
  return CreateDetectedEventRulePlaceResponseFromJSONTyped(json, false);
}

export function CreateDetectedEventRulePlaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRulePlaceResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDetectedEventRulePlaceResponseDataFromJSON(json['data']),
  };
}

export function CreateDetectedEventRulePlaceResponseToJSON(value?: CreateDetectedEventRulePlaceResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDetectedEventRulePlaceResponseDataToJSON(value.data),
  };
}

