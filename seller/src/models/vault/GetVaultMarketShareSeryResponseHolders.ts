import { GetVaultMarketShareSeryResponseHoldersDistribution, GetVaultMarketShareSeryResponseHoldersDistributionFromJSON, GetVaultMarketShareSeryResponseHoldersDistributionToJSON } from './GetVaultMarketShareSeryResponseHoldersDistribution.ts';
export interface GetVaultMarketShareSeryResponseHolders {
	holders: number;
	distribution: Array<GetVaultMarketShareSeryResponseHoldersDistribution>;
}
export function GetVaultMarketShareSeryResponseHoldersFromJSON(json: any): GetVaultMarketShareSeryResponseHolders {
	return GetVaultMarketShareSeryResponseHoldersFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseHoldersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponseHolders {
	if (json == null) return json;
	return {
		'holders': json['holders'],
		'distribution': ((json['distribution'] as Array<any>).map(GetVaultMarketShareSeryResponseHoldersDistributionFromJSON)),
	};
}
export function GetVaultMarketShareSeryResponseHoldersToJSON(value?: GetVaultMarketShareSeryResponseHolders | null): any {
	if (value == null) return value;
	return {
		'holders': value.holders,
		'distribution': ((value.distribution as Array<any>).map(GetVaultMarketShareSeryResponseHoldersDistributionToJSON)),
	};
}
