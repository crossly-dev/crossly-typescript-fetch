import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerProtectionPlanCancelResponseData,
  CreateBuyerProtectionPlanCancelResponseDataFromJSON,
  CreateBuyerProtectionPlanCancelResponseDataFromJSONTyped,
  CreateBuyerProtectionPlanCancelResponseDataToJSON,
} from './CreateBuyerProtectionPlanCancelResponseData.ts';

export interface CreateBuyerProtectionPlanCancelResponse {
  data: CreateBuyerProtectionPlanCancelResponseData;
}

export function CreateBuyerProtectionPlanCancelResponseFromJSON(json: any): CreateBuyerProtectionPlanCancelResponse {
  return CreateBuyerProtectionPlanCancelResponseFromJSONTyped(json, false);
}

export function CreateBuyerProtectionPlanCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerProtectionPlanCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerProtectionPlanCancelResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerProtectionPlanCancelResponseToJSON(value?: CreateBuyerProtectionPlanCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerProtectionPlanCancelResponseDataToJSON(value.data),
  };
}

