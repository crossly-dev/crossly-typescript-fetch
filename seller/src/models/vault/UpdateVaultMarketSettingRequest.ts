import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketSettingRequest {
  sellFromDefault?: UpdateVaultMarketSettingRequestSellFromDefaultEnum;
  suggestNewInventory?: boolean;
  insuranceRule?: UpdateVaultMarketSettingRequestInsuranceRuleEnum;
  defaultGradingTier?: string | null;
}

export enum UpdateVaultMarketSettingRequestSellFromDefaultEnum {
  VaultFirst = 'vault_first',
  WarehouseFirst = 'warehouse_first',
  Cheapest = 'cheapest'
}/**
*/
export enum UpdateVaultMarketSettingRequestInsuranceRuleEnum {
  Price = 'price',
  Cost = 'cost',
  Market = 'market'
}

export function UpdateVaultMarketSettingRequestFromJSON(json: any): UpdateVaultMarketSettingRequest {
  return UpdateVaultMarketSettingRequestFromJSONTyped(json, false);
}

export function UpdateVaultMarketSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketSettingRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellFromDefault': !exists(json, 'sellFromDefault') ? undefined : json['sellFromDefault'],
    'suggestNewInventory': !exists(json, 'suggestNewInventory') ? undefined : json['suggestNewInventory'],
    'insuranceRule': !exists(json, 'insuranceRule') ? undefined : json['insuranceRule'],
    'defaultGradingTier': !exists(json, 'defaultGradingTier') ? undefined : json['defaultGradingTier'],
  };
}

export function UpdateVaultMarketSettingRequestToJSON(value?: UpdateVaultMarketSettingRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellFromDefault': value.sellFromDefault,
    'suggestNewInventory': value.suggestNewInventory,
    'insuranceRule': value.insuranceRule,
    'defaultGradingTier': value.defaultGradingTier,
  };
}

