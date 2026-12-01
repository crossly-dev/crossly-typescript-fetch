import { exists, mapValues } from '../../runtime.ts';
import {
  CreateStorefrontConsignmentConsignorPayoutResponseData,
  CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSON,
  CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSONTyped,
  CreateStorefrontConsignmentConsignorPayoutResponseDataToJSON,
} from './CreateStorefrontConsignmentConsignorPayoutResponseData.ts';

export interface CreateStorefrontConsignmentConsignorPayoutResponse {
  data: CreateStorefrontConsignmentConsignorPayoutResponseData;
}

export function CreateStorefrontConsignmentConsignorPayoutResponseFromJSON(json: any): CreateStorefrontConsignmentConsignorPayoutResponse {
  return CreateStorefrontConsignmentConsignorPayoutResponseFromJSONTyped(json, false);
}

export function CreateStorefrontConsignmentConsignorPayoutResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorPayoutResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateStorefrontConsignmentConsignorPayoutResponseDataFromJSON(json['data']),
  };
}

export function CreateStorefrontConsignmentConsignorPayoutResponseToJSON(value?: CreateStorefrontConsignmentConsignorPayoutResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateStorefrontConsignmentConsignorPayoutResponseDataToJSON(value.data),
  };
}

