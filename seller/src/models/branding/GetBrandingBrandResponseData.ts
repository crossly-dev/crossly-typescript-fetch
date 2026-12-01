import { LabelUrl, LabelUrlFromJSON, LabelUrlToJSON } from '../common/LabelUrl.ts';
export interface GetBrandingBrandResponseData {
	brandName: string;
	brandSlug?: string | null;
	logoUrl?: string | null;
	bannerUrl?: string | null;
	story?: string | null;
	links: Array<LabelUrl>;
	/** The verified badge: set by Crossly staff in the admin portal. */
	verifiedAt?: string | null;
}
export function GetBrandingBrandResponseDataFromJSON(json: any): GetBrandingBrandResponseData {
	return GetBrandingBrandResponseDataFromJSONTyped(json, false);
}
export function GetBrandingBrandResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandResponseData {
	if (json == null) return json;
	return {
		'brandName': json['brandName'],
		'brandSlug': json['brandSlug'] ?? undefined,
		'logoUrl': json['logoUrl'] ?? undefined,
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'story': json['story'] ?? undefined,
		'links': ((json['links'] as Array<any>).map(LabelUrlFromJSON)),
		'verifiedAt': json['verifiedAt'] ?? undefined,
	};
}
export function GetBrandingBrandResponseDataToJSON(value?: GetBrandingBrandResponseData | null): any {
	if (value == null) return value;
	return {
		'brandName': value.brandName,
		'brandSlug': value.brandSlug,
		'logoUrl': value.logoUrl,
		'bannerUrl': value.bannerUrl,
		'story': value.story,
		'links': ((value.links as Array<any>).map(LabelUrlToJSON)),
		'verifiedAt': value.verifiedAt,
	};
}
