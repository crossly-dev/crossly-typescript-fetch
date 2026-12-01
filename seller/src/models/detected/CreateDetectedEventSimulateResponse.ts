import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventSimulateResponseData,
  CreateDetectedEventSimulateResponseDataFromJSON,
  CreateDetectedEventSimulateResponseDataFromJSONTyped,
  CreateDetectedEventSimulateResponseDataToJSON,
} from './CreateDetectedEventSimulateResponseData.ts';

export interface CreateDetectedEventSimulateResponse {
  data: CreateDetectedEventSimulateResponseData;
}

export function CreateDetectedEventSimulateResponseFromJSON(json: any): CreateDetectedEventSimulateResponse {
  return CreateDetectedEventSimulateResponseFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDetectedEventSimulateResponseDataFromJSON(json['data']),
  };
}

export function CreateDetectedEventSimulateResponseToJSON(value?: CreateDetectedEventSimulateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDetectedEventSimulateResponseDataToJSON(value.data),
  };
}

