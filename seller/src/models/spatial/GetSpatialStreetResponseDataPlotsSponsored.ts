/** A promoted listing on this vacant plot's hoarding (placements.ts). */
export interface GetSpatialStreetResponseDataPlotsSponsored {
	/** Buyer-page slug (the crossly platform listing id): /shop/<slug>. */
	slug: string;
	title: string;
	priceCents?: number | null;
	imageUrl?: string | null;
}
export function GetSpatialStreetResponseDataPlotsSponsoredFromJSON(json: any): GetSpatialStreetResponseDataPlotsSponsored {
	return GetSpatialStreetResponseDataPlotsSponsoredFromJSONTyped(json, false);
}
export function GetSpatialStreetResponseDataPlotsSponsoredFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialStreetResponseDataPlotsSponsored {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'],
		'priceCents': json['priceCents'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function GetSpatialStreetResponseDataPlotsSponsoredToJSON(value?: GetSpatialStreetResponseDataPlotsSponsored | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'imageUrl': value.imageUrl,
	};
}
