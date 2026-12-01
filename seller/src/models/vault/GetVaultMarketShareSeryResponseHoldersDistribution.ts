export interface GetVaultMarketShareSeryResponseHoldersDistribution {
	rank: number;
	shares: number;
	bps: number;
	pctText: string;
	you: boolean;
}
export function GetVaultMarketShareSeryResponseHoldersDistributionFromJSON(json: any): GetVaultMarketShareSeryResponseHoldersDistribution {
	return GetVaultMarketShareSeryResponseHoldersDistributionFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseHoldersDistributionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseHoldersDistribution {
	if (json == null) return json;
	return {
		'rank': json['rank'],
		'shares': json['shares'],
		'bps': json['bps'],
		'pctText': json['pctText'],
		'you': json['you'],
	};
}
export function GetVaultMarketShareSeryResponseHoldersDistributionToJSON(value?: GetVaultMarketShareSeryResponseHoldersDistribution | null): any {
	if (value == null) return value;
	return {
		'rank': value.rank,
		'shares': value.shares,
		'bps': value.bps,
		'pctText': value.pctText,
		'you': value.you,
	};
}
