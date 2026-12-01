import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldEarningPayoutAccountOnboardResponseData,
  CreateWorldEarningPayoutAccountOnboardResponseDataFromJSON,
  CreateWorldEarningPayoutAccountOnboardResponseDataFromJSONTyped,
  CreateWorldEarningPayoutAccountOnboardResponseDataToJSON,
} from './CreateWorldEarningPayoutAccountOnboardResponseData.ts';

export interface CreateWorldEarningPayoutAccountOnboardResponse {
  data: CreateWorldEarningPayoutAccountOnboardResponseData;
}

export function CreateWorldEarningPayoutAccountOnboardResponseFromJSON(json: any): CreateWorldEarningPayoutAccountOnboardResponse {
  return CreateWorldEarningPayoutAccountOnboardResponseFromJSONTyped(json, false);
}

export function CreateWorldEarningPayoutAccountOnboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldEarningPayoutAccountOnboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldEarningPayoutAccountOnboardResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldEarningPayoutAccountOnboardResponseToJSON(value?: CreateWorldEarningPayoutAccountOnboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldEarningPayoutAccountOnboardResponseDataToJSON(value.data),
  };
}

