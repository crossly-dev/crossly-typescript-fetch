import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldJobShiftReleaseResponseData,
  CreateWorldJobShiftReleaseResponseDataFromJSON,
  CreateWorldJobShiftReleaseResponseDataFromJSONTyped,
  CreateWorldJobShiftReleaseResponseDataToJSON,
} from './CreateWorldJobShiftReleaseResponseData.ts';

export interface CreateWorldJobShiftReleaseResponse {
  data: CreateWorldJobShiftReleaseResponseData;
}

export function CreateWorldJobShiftReleaseResponseFromJSON(json: any): CreateWorldJobShiftReleaseResponse {
  return CreateWorldJobShiftReleaseResponseFromJSONTyped(json, false);
}

export function CreateWorldJobShiftReleaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobShiftReleaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldJobShiftReleaseResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldJobShiftReleaseResponseToJSON(value?: CreateWorldJobShiftReleaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldJobShiftReleaseResponseDataToJSON(value.data),
  };
}

