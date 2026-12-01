export interface GetVaultMarketSupplyRoundUpResponseRoundUpEntries {
	id: string;
	kind: string;
	cents: number;
	createdAt: string;
}
export function GetVaultMarketSupplyRoundUpResponseRoundUpEntriesFromJSON(json: any): GetVaultMarketSupplyRoundUpResponseRoundUpEntries {
	return GetVaultMarketSupplyRoundUpResponseRoundUpEntriesFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyRoundUpResponseRoundUpEntriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyRoundUpResponseRoundUpEntries {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'cents': json['cents'],
		'createdAt': json['createdAt'],
	};
}
export function GetVaultMarketSupplyRoundUpResponseRoundUpEntriesToJSON(value?: GetVaultMarketSupplyRoundUpResponseRoundUpEntries | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'cents': value.cents,
		'createdAt': value.createdAt,
	};
}
