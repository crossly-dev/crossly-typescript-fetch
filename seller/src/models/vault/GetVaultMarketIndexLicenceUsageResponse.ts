import { GetVaultMarketIndexLicenceUsageResponseUsage, GetVaultMarketIndexLicenceUsageResponseUsageFromJSON, GetVaultMarketIndexLicenceUsageResponseUsageToJSON } from './GetVaultMarketIndexLicenceUsageResponseUsage.ts';
export interface GetVaultMarketIndexLicenceUsageResponse {
	days: number;
	usage: Array<GetVaultMarketIndexLicenceUsageResponseUsage>;
}
export function GetVaultMarketIndexLicenceUsageResponseFromJSON(json: any): GetVaultMarketIndexLicenceUsageResponse {
	return GetVaultMarketIndexLicenceUsageResponseFromJSONTyped(json, false);
}
export function GetVaultMarketIndexLicenceUsageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexLicenceUsageResponse {
	if (json == null) return json;
	return {
		'days': json['days'],
		'usage': ((json['usage'] as Array<any>).map(GetVaultMarketIndexLicenceUsageResponseUsageFromJSON)),
	};
}
export function GetVaultMarketIndexLicenceUsageResponseToJSON(value?: GetVaultMarketIndexLicenceUsageResponse | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'usage': ((value.usage as Array<any>).map(GetVaultMarketIndexLicenceUsageResponseUsageToJSON)),
	};
}
