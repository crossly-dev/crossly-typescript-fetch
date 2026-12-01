export interface GetVaultMarketMmKeyResponseDmm {
	name: string;
	meeting: boolean;
}
export function GetVaultMarketMmKeyResponseDmmFromJSON(json: any): GetVaultMarketMmKeyResponseDmm {
	return GetVaultMarketMmKeyResponseDmmFromJSONTyped(json, false);
}
export function GetVaultMarketMmKeyResponseDmmFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMmKeyResponseDmm {
	if (json == null) return json;
	return {
		'name': json['name'],
		'meeting': json['meeting'],
	};
}
export function GetVaultMarketMmKeyResponseDmmToJSON(value?: GetVaultMarketMmKeyResponseDmm | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'meeting': value.meeting,
	};
}
