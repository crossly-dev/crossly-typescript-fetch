import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceReceiptAckResponseData,
  CreateWorldExperienceReceiptAckResponseDataFromJSON,
  CreateWorldExperienceReceiptAckResponseDataFromJSONTyped,
  CreateWorldExperienceReceiptAckResponseDataToJSON,
} from './CreateWorldExperienceReceiptAckResponseData.ts';

export interface CreateWorldExperienceReceiptAckResponse {
  data: CreateWorldExperienceReceiptAckResponseData;
}

export function CreateWorldExperienceReceiptAckResponseFromJSON(json: any): CreateWorldExperienceReceiptAckResponse {
  return CreateWorldExperienceReceiptAckResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceReceiptAckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceReceiptAckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceReceiptAckResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceReceiptAckResponseToJSON(value?: CreateWorldExperienceReceiptAckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceReceiptAckResponseDataToJSON(value.data),
  };
}

