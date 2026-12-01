import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceRewardDepositResponseData,
  CreateWorldExperienceRewardDepositResponseDataFromJSON,
  CreateWorldExperienceRewardDepositResponseDataFromJSONTyped,
  CreateWorldExperienceRewardDepositResponseDataToJSON,
} from './CreateWorldExperienceRewardDepositResponseData.ts';

export interface CreateWorldExperienceRewardDepositResponse {
  data: CreateWorldExperienceRewardDepositResponseData;
}

export function CreateWorldExperienceRewardDepositResponseFromJSON(json: any): CreateWorldExperienceRewardDepositResponse {
  return CreateWorldExperienceRewardDepositResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardDepositResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDepositResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceRewardDepositResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceRewardDepositResponseToJSON(value?: CreateWorldExperienceRewardDepositResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceRewardDepositResponseDataToJSON(value.data),
  };
}

