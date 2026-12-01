export interface GetVaultMarketFeeQuoteResponsePrograms {
	lp: boolean;
	dmm: boolean;
	volumeTier: boolean;
	memberTier?: GetVaultMarketFeeQuoteResponseProgramsMemberTierEnum;
}
export enum GetVaultMarketFeeQuoteResponseProgramsMemberTierEnum {
	Pro = 'pro',
	Classic = 'classic'
}
export function GetVaultMarketFeeQuoteResponseProgramsFromJSON(json: any): GetVaultMarketFeeQuoteResponsePrograms {
	return GetVaultMarketFeeQuoteResponseProgramsFromJSONTyped(json, false);
}
export function GetVaultMarketFeeQuoteResponseProgramsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketFeeQuoteResponsePrograms {
	if (json == null) return json;
	return {
		'lp': json['lp'],
		'dmm': json['dmm'],
		'volumeTier': json['volumeTier'],
		'memberTier': json['memberTier'] ?? undefined,
	};
}
export function GetVaultMarketFeeQuoteResponseProgramsToJSON(value?: GetVaultMarketFeeQuoteResponsePrograms | null): any {
	if (value == null) return value;
	return {
		'lp': value.lp,
		'dmm': value.dmm,
		'volumeTier': value.volumeTier,
		'memberTier': value.memberTier,
	};
}
