export interface ListVaultMarketOffersItemInstantExit {
	available: boolean;
	reason?: string | null;
	sellableUnitIds: Array<string>;
}
export function ListVaultMarketOffersItemInstantExitFromJSON(json: any): ListVaultMarketOffersItemInstantExit {
	return ListVaultMarketOffersItemInstantExitFromJSONTyped(json, false);
}
export function ListVaultMarketOffersItemInstantExitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOffersItemInstantExit {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'sellableUnitIds': json['sellableUnitIds'],
	};
}
export function ListVaultMarketOffersItemInstantExitToJSON(value?: ListVaultMarketOffersItemInstantExit | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
		'sellableUnitIds': value.sellableUnitIds,
	};
}
