import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePayoutPayoutResponseData,
  CreatePayoutPayoutResponseDataFromJSON,
  CreatePayoutPayoutResponseDataFromJSONTyped,
  CreatePayoutPayoutResponseDataToJSON,
} from './CreatePayoutPayoutResponseData.ts';

export interface CreatePayoutPayoutResponse {
  data: CreatePayoutPayoutResponseData;
}

export function CreatePayoutPayoutResponseFromJSON(json: any): CreatePayoutPayoutResponse {
  return CreatePayoutPayoutResponseFromJSONTyped(json, false);
}

export function CreatePayoutPayoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePayoutPayoutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePayoutPayoutResponseDataFromJSON(json['data']),
  };
}

export function CreatePayoutPayoutResponseToJSON(value?: CreatePayoutPayoutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePayoutPayoutResponseDataToJSON(value.data),
  };
}

