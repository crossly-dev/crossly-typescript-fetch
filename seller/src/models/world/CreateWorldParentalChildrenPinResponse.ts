import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldParentalChildrenPinResponseData,
  CreateWorldParentalChildrenPinResponseDataFromJSON,
  CreateWorldParentalChildrenPinResponseDataFromJSONTyped,
  CreateWorldParentalChildrenPinResponseDataToJSON,
} from './CreateWorldParentalChildrenPinResponseData.ts';

export interface CreateWorldParentalChildrenPinResponse {
  data: CreateWorldParentalChildrenPinResponseData;
}

export function CreateWorldParentalChildrenPinResponseFromJSON(json: any): CreateWorldParentalChildrenPinResponse {
  return CreateWorldParentalChildrenPinResponseFromJSONTyped(json, false);
}

export function CreateWorldParentalChildrenPinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldParentalChildrenPinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldParentalChildrenPinResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldParentalChildrenPinResponseToJSON(value?: CreateWorldParentalChildrenPinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldParentalChildrenPinResponseDataToJSON(value.data),
  };
}

