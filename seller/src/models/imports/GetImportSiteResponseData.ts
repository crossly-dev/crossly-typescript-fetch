import { GetImportSiteResponseDataSites, GetImportSiteResponseDataSitesFromJSON, GetImportSiteResponseDataSitesToJSON } from './GetImportSiteResponseDataSites.ts';
export interface GetImportSiteResponseData {
	platform: string;
	/** The account's own site — the picker's default. */
	home?: string | null;
	sites: Array<GetImportSiteResponseDataSites>;
	/** Where the counts came from. */
	source: GetImportSiteResponseDataSourceEnum;
}
export enum GetImportSiteResponseDataSourceEnum {
	None = 'none',
	Imported = 'imported',
	Sample = 'sample'
}
export function GetImportSiteResponseDataFromJSON(json: any): GetImportSiteResponseData {
	return GetImportSiteResponseDataFromJSONTyped(json, false);
}
export function GetImportSiteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetImportSiteResponseData {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'home': json['home'] ?? undefined,
		'sites': ((json['sites'] as Array<any>).map(GetImportSiteResponseDataSitesFromJSON)),
		'source': json['source'],
	};
}
export function GetImportSiteResponseDataToJSON(value?: GetImportSiteResponseData | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'home': value.home,
		'sites': ((value.sites as Array<any>).map(GetImportSiteResponseDataSitesToJSON)),
		'source': value.source,
	};
}
