export interface GetVaultMarketIndexLicenceUsageResponseUsage {
	indexSlug?: string | null;
	endpoint: string;
	dcm: string;
	reads: number;
	firstAt: string;
	lastAt: string;
}
export function GetVaultMarketIndexLicenceUsageResponseUsageFromJSON(json: any): GetVaultMarketIndexLicenceUsageResponseUsage {
	return GetVaultMarketIndexLicenceUsageResponseUsageFromJSONTyped(json, false);
}
export function GetVaultMarketIndexLicenceUsageResponseUsageFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexLicenceUsageResponseUsage {
	if (json == null) return json;
	return {
		'indexSlug': json['indexSlug'] ?? undefined,
		'endpoint': json['endpoint'],
		'dcm': json['dcm'],
		'reads': json['reads'],
		'firstAt': json['firstAt'],
		'lastAt': json['lastAt'],
	};
}
export function GetVaultMarketIndexLicenceUsageResponseUsageToJSON(value?: GetVaultMarketIndexLicenceUsageResponseUsage | null): any {
	if (value == null) return value;
	return {
		'indexSlug': value.indexSlug,
		'endpoint': value.endpoint,
		'dcm': value.dcm,
		'reads': value.reads,
		'firstAt': value.firstAt,
		'lastAt': value.lastAt,
	};
}
