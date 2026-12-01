export interface GetVaultMarketOptionChainResponseExpiries {
	day: string;
	cycle: string;
	contracts: number;
}
export function GetVaultMarketOptionChainResponseExpiriesFromJSON(json: any): GetVaultMarketOptionChainResponseExpiries {
	return GetVaultMarketOptionChainResponseExpiriesFromJSONTyped(json, false);
}
export function GetVaultMarketOptionChainResponseExpiriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionChainResponseExpiries {
	if (json == null) return json;
	return {
		'day': json['day'],
		'cycle': json['cycle'],
		'contracts': json['contracts'],
	};
}
export function GetVaultMarketOptionChainResponseExpiriesToJSON(value?: GetVaultMarketOptionChainResponseExpiries | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'cycle': value.cycle,
		'contracts': value.contracts,
	};
}
