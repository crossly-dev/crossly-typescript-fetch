export interface GetVaultMarketNavResponseHoldingsAdministratorMark {
	label: string;
	cents: number;
	day: string;
	administrator: string;
}
export function GetVaultMarketNavResponseHoldingsAdministratorMarkFromJSON(json: any): GetVaultMarketNavResponseHoldingsAdministratorMark {
	return GetVaultMarketNavResponseHoldingsAdministratorMarkFromJSONTyped(json, false);
}
export function GetVaultMarketNavResponseHoldingsAdministratorMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseHoldingsAdministratorMark {
	if (json == null) return json;
	return {
		'label': json['label'],
		'cents': json['cents'],
		'day': json['day'],
		'administrator': json['administrator'],
	};
}
export function GetVaultMarketNavResponseHoldingsAdministratorMarkToJSON(value?: GetVaultMarketNavResponseHoldingsAdministratorMark | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'cents': value.cents,
		'day': value.day,
		'administrator': value.administrator,
	};
}
