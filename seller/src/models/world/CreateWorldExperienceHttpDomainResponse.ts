import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceHttpDomainResponseData,
  CreateWorldExperienceHttpDomainResponseDataFromJSON,
  CreateWorldExperienceHttpDomainResponseDataFromJSONTyped,
  CreateWorldExperienceHttpDomainResponseDataToJSON,
} from './CreateWorldExperienceHttpDomainResponseData.ts';

export interface CreateWorldExperienceHttpDomainResponse {
  data: CreateWorldExperienceHttpDomainResponseData;
}

export function CreateWorldExperienceHttpDomainResponseFromJSON(json: any): CreateWorldExperienceHttpDomainResponse {
  return CreateWorldExperienceHttpDomainResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceHttpDomainResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceHttpDomainResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceHttpDomainResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceHttpDomainResponseToJSON(value?: CreateWorldExperienceHttpDomainResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceHttpDomainResponseDataToJSON(value.data),
  };
}

