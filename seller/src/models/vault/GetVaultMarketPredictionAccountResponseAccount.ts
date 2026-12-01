export interface GetVaultMarketPredictionAccountResponseAccount {
	venue: GetVaultMarketPredictionAccountResponseAccountVenueEnum;
	status: string;
	opened: boolean;
	region?: string | null;
	termsVersion?: string | null;
	termsAcceptedAt?: string | null;
}
export enum GetVaultMarketPredictionAccountResponseAccountVenueEnum {
	Self = 'self',
	Partner = 'partner'
}
export function GetVaultMarketPredictionAccountResponseAccountFromJSON(json: any): GetVaultMarketPredictionAccountResponseAccount {
	return GetVaultMarketPredictionAccountResponseAccountFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionAccountResponseAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionAccountResponseAccount {
	if (json == null) return json;
	return {
		'venue': json['venue'],
		'status': json['status'],
		'opened': json['opened'],
		'region': json['region'] ?? undefined,
		'termsVersion': json['termsVersion'] ?? undefined,
		'termsAcceptedAt': json['termsAcceptedAt'] ?? undefined,
	};
}
export function GetVaultMarketPredictionAccountResponseAccountToJSON(value?: GetVaultMarketPredictionAccountResponseAccount | null): any {
	if (value == null) return value;
	return {
		'venue': value.venue,
		'status': value.status,
		'opened': value.opened,
		'region': value.region,
		'termsVersion': value.termsVersion,
		'termsAcceptedAt': value.termsAcceptedAt,
	};
}
