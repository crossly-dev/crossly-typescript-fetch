export interface GetBuyerVaultMarketShareResponseVenue {
	mode: GetBuyerVaultMarketShareResponseVenueModeEnum;
	live: boolean;
	missing: Array<string>;
	issuer?: string | null;
	termsVersion?: string | null;
	operator: string;
	moneyHeldBy: string;
}
export enum GetBuyerVaultMarketShareResponseVenueModeEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function GetBuyerVaultMarketShareResponseVenueFromJSON(json: any): GetBuyerVaultMarketShareResponseVenue {
	return GetBuyerVaultMarketShareResponseVenueFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareResponseVenueFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponseVenue {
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
export function GetBuyerVaultMarketShareResponseVenueToJSON(value?: GetBuyerVaultMarketShareResponseVenue | null): any {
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
