import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDetectedEventSimulateImpactResponseData,
  CreateDetectedEventSimulateImpactResponseDataFromJSON,
  CreateDetectedEventSimulateImpactResponseDataFromJSONTyped,
  CreateDetectedEventSimulateImpactResponseDataToJSON,
} from './CreateDetectedEventSimulateImpactResponseData.ts';

export interface CreateDetectedEventSimulateImpactResponse {
  data: CreateDetectedEventSimulateImpactResponseData;
}

export function CreateDetectedEventSimulateImpactResponseFromJSON(json: any): CreateDetectedEventSimulateImpactResponse {
  return CreateDetectedEventSimulateImpactResponseFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateImpactResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateDetectedEventSimulateImpactResponseDataFromJSON(json['data']),
  };
}

export function CreateDetectedEventSimulateImpactResponseToJSON(value?: CreateDetectedEventSimulateImpactResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateDetectedEventSimulateImpactResponseDataToJSON(value.data),
  };
}

