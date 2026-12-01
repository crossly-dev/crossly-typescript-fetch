import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceAlertAckResponseData,
  CreateWorldExperienceAlertAckResponseDataFromJSON,
  CreateWorldExperienceAlertAckResponseDataFromJSONTyped,
  CreateWorldExperienceAlertAckResponseDataToJSON,
} from './CreateWorldExperienceAlertAckResponseData.ts';

export interface CreateWorldExperienceAlertAckResponse {
  data: CreateWorldExperienceAlertAckResponseData;
}

export function CreateWorldExperienceAlertAckResponseFromJSON(json: any): CreateWorldExperienceAlertAckResponse {
  return CreateWorldExperienceAlertAckResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceAlertAckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAlertAckResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceAlertAckResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceAlertAckResponseToJSON(value?: CreateWorldExperienceAlertAckResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceAlertAckResponseDataToJSON(value.data),
  };
}

