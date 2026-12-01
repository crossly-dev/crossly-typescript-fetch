export interface GetVaultMarketMarketResponseHistory {
	day: string;
	cents?: number | null;
	quality: GetVaultMarketMarketResponseHistoryQualityEnum;
}
export enum GetVaultMarketMarketResponseHistoryQualityEnum {
	None = 'none',
	C = 'C',
	A = 'A',
	B = 'B'
}
export function GetVaultMarketMarketResponseHistoryFromJSON(json: any): GetVaultMarketMarketResponseHistory {
	return GetVaultMarketMarketResponseHistoryFromJSONTyped(json, false);
}
export function GetVaultMarketMarketResponseHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseHistory {
	if (json == null) return json;
	return {
		'day': json['day'],
		'cents': json['cents'] ?? undefined,
		'quality': json['quality'],
	};
}
export function GetVaultMarketMarketResponseHistoryToJSON(value?: GetVaultMarketMarketResponseHistory | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'cents': value.cents,
		'quality': value.quality,
	};
}
