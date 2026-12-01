import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketSupplyDepositRequest {
  autoListBps?: number | null;
  lendWhenIdle?: boolean;
}

export function UpdateVaultMarketSupplyDepositRequestFromJSON(json: any): UpdateVaultMarketSupplyDepositRequest {
  return UpdateVaultMarketSupplyDepositRequestFromJSONTyped(json, false);
}

export function UpdateVaultMarketSupplyDepositRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketSupplyDepositRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'autoListBps': !exists(json, 'autoListBps') ? undefined : json['autoListBps'],
    'lendWhenIdle': !exists(json, 'lendWhenIdle') ? undefined : json['lendWhenIdle'],
  };
}

export function UpdateVaultMarketSupplyDepositRequestToJSON(value?: UpdateVaultMarketSupplyDepositRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'autoListBps': value.autoListBps,
    'lendWhenIdle': value.lendWhenIdle,
  };
}

