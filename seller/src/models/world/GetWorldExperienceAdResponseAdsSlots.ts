export interface GetWorldExperienceAdResponseAdsSlots {
	adToken: string;
	slug: string;
	title: string;
	thumbnail?: string | null;
	priceCents: number;
	salePriceCents?: number | null;
	sellerDisplayName?: string | null;
}
export function GetWorldExperienceAdResponseAdsSlotsFromJSON(json: any): GetWorldExperienceAdResponseAdsSlots {
	return GetWorldExperienceAdResponseAdsSlotsFromJSONTyped(json, false);
}
export function GetWorldExperienceAdResponseAdsSlotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdResponseAdsSlots {
	if (json == null) return json;
	return {
		'adToken': json['adToken'],
		'slug': json['slug'],
		'title': json['title'],
		'thumbnail': json['thumbnail'] ?? undefined,
		'priceCents': json['priceCents'],
		'salePriceCents': json['salePriceCents'] ?? undefined,
		'sellerDisplayName': json['sellerDisplayName'] ?? undefined,
	};
}
export function GetWorldExperienceAdResponseAdsSlotsToJSON(value?: GetWorldExperienceAdResponseAdsSlots | null): any {
	if (value == null) return value;
	return {
		'adToken': value.adToken,
		'slug': value.slug,
		'title': value.title,
		'thumbnail': value.thumbnail,
		'priceCents': value.priceCents,
		'salePriceCents': value.salePriceCents,
		'sellerDisplayName': value.sellerDisplayName,
	};
}
