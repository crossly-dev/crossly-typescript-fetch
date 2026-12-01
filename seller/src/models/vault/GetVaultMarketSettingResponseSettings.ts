import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSettingResponseSettings {
  sellFromDefault: GetVaultMarketSettingResponseSettingsSellFromDefaultEnum;
  suggestNewInventory: boolean;
  insuranceRule: GetVaultMarketSettingResponseSettingsInsuranceRuleEnum;
  defaultGradingTier?: string | null;
  updatedAt?: string | null;
}

export enum GetVaultMarketSettingResponseSettingsSellFromDefaultEnum {
  VaultFirst = 'vault_first',
  WarehouseFirst = 'warehouse_first',
  Cheapest = 'cheapest'
}/**
*/
export enum GetVaultMarketSettingResponseSettingsInsuranceRuleEnum {
  Price = 'price',
  Cost = 'cost',
  Market = 'market'
}

export function GetVaultMarketSettingResponseSettingsFromJSON(json: any): GetVaultMarketSettingResponseSettings {
  return GetVaultMarketSettingResponseSettingsFromJSONTyped(json, false);
}

export function GetVaultMarketSettingResponseSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSettingResponseSettings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellFromDefault': json['sellFromDefault'],
    'suggestNewInventory': json['suggestNewInventory'],
    'insuranceRule': json['insuranceRule'],
    'defaultGradingTier': !exists(json, 'defaultGradingTier') ? undefined : json['defaultGradingTier'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetVaultMarketSettingResponseSettingsToJSON(value?: GetVaultMarketSettingResponseSettings | null): any {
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
    'updatedAt': value.updatedAt,
  };
}

