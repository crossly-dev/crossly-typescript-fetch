import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceReservedServerResponseData,
  CreateWorldExperienceReservedServerResponseDataFromJSON,
  CreateWorldExperienceReservedServerResponseDataFromJSONTyped,
  CreateWorldExperienceReservedServerResponseDataToJSON,
} from './CreateWorldExperienceReservedServerResponseData.ts';

export interface CreateWorldExperienceReservedServerResponse {
  data: CreateWorldExperienceReservedServerResponseData;
}

export function CreateWorldExperienceReservedServerResponseFromJSON(json: any): CreateWorldExperienceReservedServerResponse {
  return CreateWorldExperienceReservedServerResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceReservedServerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceReservedServerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceReservedServerResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceReservedServerResponseToJSON(value?: CreateWorldExperienceReservedServerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceReservedServerResponseDataToJSON(value.data),
  };
}

