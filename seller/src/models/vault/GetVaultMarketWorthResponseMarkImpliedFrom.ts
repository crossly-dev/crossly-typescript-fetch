export interface GetVaultMarketWorthResponseMarkImpliedFrom {
	label: string;
}
export function GetVaultMarketWorthResponseMarkImpliedFromFromJSON(json: any): GetVaultMarketWorthResponseMarkImpliedFrom {
	return GetVaultMarketWorthResponseMarkImpliedFromFromJSONTyped(json, false);
}
export function GetVaultMarketWorthResponseMarkImpliedFromFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseMarkImpliedFrom {
	if (json == null) return json;
	return {
		'label': json['label'],
	};
}
export function GetVaultMarketWorthResponseMarkImpliedFromToJSON(value?: GetVaultMarketWorthResponseMarkImpliedFrom | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
	};
}
