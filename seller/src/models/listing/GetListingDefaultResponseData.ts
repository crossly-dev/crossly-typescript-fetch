import { GetListingDefaultResponseDataAi, GetListingDefaultResponseDataAiFromJSON, GetListingDefaultResponseDataAiToJSON } from './GetListingDefaultResponseDataAi.ts';
export interface GetListingDefaultResponseData {
	ai: GetListingDefaultResponseDataAi;
	descriptionFooter: string;
	marketplaceFooters: { [key: string]: any; };
	defaultMarketplaces: Array<string>;
	/** Marketplace id → crop | pad_white | pad_black (Settings › Listing defaults › Photos); absent = as uploaded. */
	photoFit: { [key: string]: any; };
	staleAfterDays: number;
	requireSku: boolean;
	/** The store row's version (send it back as `expectedVersion` to refuse a stale save). */
	version?: number | null;
}
export function GetListingDefaultResponseDataFromJSON(json: any): GetListingDefaultResponseData {
	return GetListingDefaultResponseDataFromJSONTyped(json, false);
}
export function GetListingDefaultResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingDefaultResponseData {
	if (json == null) return json;
	return {
		'ai': GetListingDefaultResponseDataAiFromJSON(json['ai']),
		'descriptionFooter': json['descriptionFooter'],
		'marketplaceFooters': json['marketplaceFooters'],
		'defaultMarketplaces': json['defaultMarketplaces'],
		'photoFit': json['photoFit'],
		'staleAfterDays': json['staleAfterDays'],
		'requireSku': json['requireSku'],
		'version': json['version'] ?? undefined,
	};
}
export function GetListingDefaultResponseDataToJSON(value?: GetListingDefaultResponseData | null): any {
	if (value == null) return value;
	return {
		'ai': GetListingDefaultResponseDataAiToJSON(value.ai),
		'descriptionFooter': value.descriptionFooter,
		'marketplaceFooters': value.marketplaceFooters,
		'defaultMarketplaces': value.defaultMarketplaces,
		'photoFit': value.photoFit,
		'staleAfterDays': value.staleAfterDays,
		'requireSku': value.requireSku,
		'version': value.version,
	};
}
