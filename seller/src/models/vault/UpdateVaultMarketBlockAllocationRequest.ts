import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketBlockRequestPlan,
  CreateVaultMarketBlockRequestPlanFromJSON,
  CreateVaultMarketBlockRequestPlanFromJSONTyped,
  CreateVaultMarketBlockRequestPlanToJSON,
} from './CreateVaultMarketBlockRequestPlan.ts';

export interface UpdateVaultMarketBlockAllocationRequest {
  plan: Array<CreateVaultMarketBlockRequestPlan>;
}

export function UpdateVaultMarketBlockAllocationRequestFromJSON(json: any): UpdateVaultMarketBlockAllocationRequest {
  return UpdateVaultMarketBlockAllocationRequestFromJSONTyped(json, false);
}

export function UpdateVaultMarketBlockAllocationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketBlockAllocationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'plan': ((json['plan'] as Array<any>).map(CreateVaultMarketBlockRequestPlanFromJSON)),
  };
}

export function UpdateVaultMarketBlockAllocationRequestToJSON(value?: UpdateVaultMarketBlockAllocationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'plan': ((value.plan as Array<any>).map(CreateVaultMarketBlockRequestPlanToJSON)),
  };
}

