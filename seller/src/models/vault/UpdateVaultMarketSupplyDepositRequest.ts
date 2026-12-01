export interface UpdateVaultMarketSupplyDepositRequest {
	autoListBps?: number | null;
	lendWhenIdle?: boolean;
}
export function UpdateVaultMarketSupplyDepositRequestFromJSON(json: any): UpdateVaultMarketSupplyDepositRequest {
	return UpdateVaultMarketSupplyDepositRequestFromJSONTyped(json, false);
}
export function UpdateVaultMarketSupplyDepositRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketSupplyDepositRequest {
	if (json == null) return json;
	return {
		'autoListBps': json['autoListBps'] ?? undefined,
		'lendWhenIdle': json['lendWhenIdle'] ?? undefined,
	};
}
export function UpdateVaultMarketSupplyDepositRequestToJSON(value?: UpdateVaultMarketSupplyDepositRequest | null): any {
	if (value == null) return value;
	return {
		'autoListBps': value.autoListBps,
		'lendWhenIdle': value.lendWhenIdle,
	};
}
