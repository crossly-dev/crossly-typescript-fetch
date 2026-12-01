import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketBlockRequestPlan {
  subaccountId: string;
  quantity: number;
}

export function CreateVaultMarketBlockRequestPlanFromJSON(json: any): CreateVaultMarketBlockRequestPlan {
  return CreateVaultMarketBlockRequestPlanFromJSONTyped(json, false);
}

export function CreateVaultMarketBlockRequestPlanFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketBlockRequestPlan {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subaccountId': json['subaccountId'],
    'quantity': json['quantity'],
  };
}

export function CreateVaultMarketBlockRequestPlanToJSON(value?: CreateVaultMarketBlockRequestPlan | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subaccountId': value.subaccountId,
    'quantity': value.quantity,
  };
}

