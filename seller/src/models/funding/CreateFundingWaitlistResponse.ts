import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingWaitlistResponseData,
  CreateFundingWaitlistResponseDataFromJSON,
  CreateFundingWaitlistResponseDataFromJSONTyped,
  CreateFundingWaitlistResponseDataToJSON,
} from './CreateFundingWaitlistResponseData.ts';

export interface CreateFundingWaitlistResponse {
  data: CreateFundingWaitlistResponseData;
}

export function CreateFundingWaitlistResponseFromJSON(json: any): CreateFundingWaitlistResponse {
  return CreateFundingWaitlistResponseFromJSONTyped(json, false);
}

export function CreateFundingWaitlistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingWaitlistResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingWaitlistResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingWaitlistResponseToJSON(value?: CreateFundingWaitlistResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingWaitlistResponseDataToJSON(value.data),
  };
}

