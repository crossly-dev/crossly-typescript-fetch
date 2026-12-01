import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePayoutConnectOnboardResponseData,
  CreatePayoutConnectOnboardResponseDataFromJSON,
  CreatePayoutConnectOnboardResponseDataFromJSONTyped,
  CreatePayoutConnectOnboardResponseDataToJSON,
} from './CreatePayoutConnectOnboardResponseData.ts';

export interface CreatePayoutConnectOnboardResponse {
  data: CreatePayoutConnectOnboardResponseData;
}

export function CreatePayoutConnectOnboardResponseFromJSON(json: any): CreatePayoutConnectOnboardResponse {
  return CreatePayoutConnectOnboardResponseFromJSONTyped(json, false);
}

export function CreatePayoutConnectOnboardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutConnectOnboardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePayoutConnectOnboardResponseDataFromJSON(json['data']),
  };
}

export function CreatePayoutConnectOnboardResponseToJSON(value?: CreatePayoutConnectOnboardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePayoutConnectOnboardResponseDataToJSON(value.data),
  };
}

