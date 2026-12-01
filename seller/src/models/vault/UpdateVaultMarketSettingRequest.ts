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
	if (json == null) return json;
	return {
		'sellFromDefault': json['sellFromDefault'] ?? undefined,
		'suggestNewInventory': json['suggestNewInventory'] ?? undefined,
		'insuranceRule': json['insuranceRule'] ?? undefined,
		'defaultGradingTier': json['defaultGradingTier'] ?? undefined,
	};
}
export function UpdateVaultMarketSettingRequestToJSON(value?: UpdateVaultMarketSettingRequest | null): any {
	if (value == null) return value;
	return {
		'sellFromDefault': value.sellFromDefault,
		'suggestNewInventory': value.suggestNewInventory,
		'insuranceRule': value.insuranceRule,
		'defaultGradingTier': value.defaultGradingTier,
	};
}
