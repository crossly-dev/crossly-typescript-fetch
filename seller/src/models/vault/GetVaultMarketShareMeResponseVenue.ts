export interface GetVaultMarketShareMeResponseVenue {
	mode: GetVaultMarketShareMeResponseVenueModeEnum;
	live: boolean;
	missing: Array<string>;
	issuer?: string | null;
	termsVersion?: string | null;
	operator: string;
	moneyHeldBy: string;
}
export enum GetVaultMarketShareMeResponseVenueModeEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function GetVaultMarketShareMeResponseVenueFromJSON(json: any): GetVaultMarketShareMeResponseVenue {
	return GetVaultMarketShareMeResponseVenueFromJSONTyped(json, false);
}
export function GetVaultMarketShareMeResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareMeResponseVenue {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'live': json['live'],
		'missing': json['missing'],
		'issuer': json['issuer'] ?? undefined,
		'termsVersion': json['termsVersion'] ?? undefined,
		'operator': json['operator'],
		'moneyHeldBy': json['moneyHeldBy'],
	};
}
export function GetVaultMarketShareMeResponseVenueToJSON(value?: GetVaultMarketShareMeResponseVenue | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'live': value.live,
		'missing': value.missing,
		'issuer': value.issuer,
		'termsVersion': value.termsVersion,
		'operator': value.operator,
		'moneyHeldBy': value.moneyHeldBy,
	};
}
