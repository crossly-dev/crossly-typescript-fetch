import { exists } from '../../runtime.ts';
import { GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns, GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsFromJSON, GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsToJSON } from './GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns.ts';
export interface GetBuyerCatalogListingMySizeResponseData {
	brandRuns?: GetBuyerCatalogListingMySizeResponseDataOneOfBrandRuns | null;
	domain: string;
	/** Their size here, from what they kept — null when the history is silent. */
	yourSize?: string | null;
	/** How many kept items it rests on. */
	basis?: number;
	/** Their size in this brand specifically, when they've bought it. */
	brandSize?: string | null;
	/** This listing against their size. */
	verdict?: GetBuyerCatalogListingMySizeResponseDataVerdictEnum;
	/** They told us this exact brand + size ran small/large on them. */
	warning?: GetBuyerCatalogListingMySizeResponseDataWarningEnum;
	signedOut?: boolean;
}
export enum GetBuyerCatalogListingMySizeResponseDataVerdictEnum {
	Unknown = 'unknown',
	YourSize = 'your_size',
	Smaller = 'smaller',
	Larger = 'larger',
	Different = 'different'
}/**
*/
export enum GetBuyerCatalogListingMySizeResponseDataWarningEnum {
	Small = 'ran_small',
	Large = 'ran_large'
}
export function GetBuyerCatalogListingMySizeResponseDataFromJSON(json: any): GetBuyerCatalogListingMySizeResponseData {
	return GetBuyerCatalogListingMySizeResponseDataFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingMySizeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingMySizeResponseData {
	if (json == null) return json;
	return {
		'brandRuns': !exists(json, 'brandRuns') ? undefined : GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsFromJSON(json['brandRuns']),
		'domain': json['domain'],
		'yourSize': json['yourSize'] ?? undefined,
		'basis': json['basis'] ?? undefined,
		'brandSize': json['brandSize'] ?? undefined,
		'verdict': json['verdict'] ?? undefined,
		'warning': json['warning'] ?? undefined,
		'signedOut': json['signedOut'] ?? undefined,
	};
}
export function GetBuyerCatalogListingMySizeResponseDataToJSON(value?: GetBuyerCatalogListingMySizeResponseData | null): any {
	if (value == null) return value;
	return {
		'brandRuns': GetBuyerCatalogListingMySizeResponseDataOneOfBrandRunsToJSON(value.brandRuns),
		'domain': value.domain,
		'yourSize': value.yourSize,
		'basis': value.basis,
		'brandSize': value.brandSize,
		'verdict': value.verdict,
		'warning': value.warning,
		'signedOut': value.signedOut,
	};
}
