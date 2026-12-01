import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceAnalyticQueryResponseData,
  CreateWorldExperienceAnalyticQueryResponseDataFromJSON,
  CreateWorldExperienceAnalyticQueryResponseDataFromJSONTyped,
  CreateWorldExperienceAnalyticQueryResponseDataToJSON,
} from './CreateWorldExperienceAnalyticQueryResponseData.ts';

export interface CreateWorldExperienceAnalyticQueryResponse {
  data: CreateWorldExperienceAnalyticQueryResponseData;
}

export function CreateWorldExperienceAnalyticQueryResponseFromJSON(json: any): CreateWorldExperienceAnalyticQueryResponse {
  return CreateWorldExperienceAnalyticQueryResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceAnalyticQueryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAnalyticQueryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceAnalyticQueryResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceAnalyticQueryResponseToJSON(value?: CreateWorldExperienceAnalyticQueryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceAnalyticQueryResponseDataToJSON(value.data),
  };
}

