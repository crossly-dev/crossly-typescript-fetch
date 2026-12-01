import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBillingUpgradeResponseData,
  CreateBillingUpgradeResponseDataFromJSON,
  CreateBillingUpgradeResponseDataFromJSONTyped,
  CreateBillingUpgradeResponseDataToJSON,
} from './CreateBillingUpgradeResponseData.ts';

export interface CreateBillingUpgradeResponse {
  data: CreateBillingUpgradeResponseData;
}

export function CreateBillingUpgradeResponseFromJSON(json: any): CreateBillingUpgradeResponse {
  return CreateBillingUpgradeResponseFromJSONTyped(json, false);
}

export function CreateBillingUpgradeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBillingUpgradeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBillingUpgradeResponseDataFromJSON(json['data']),
  };
}

export function CreateBillingUpgradeResponseToJSON(value?: CreateBillingUpgradeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBillingUpgradeResponseDataToJSON(value.data),
  };
}

