export interface ListSponsoredAdListingsItem {
	title: string;
	thumbnail?: string | null;
	slug?: string | null;
	campaigns: number;
	spendCents: number;
	impressions: number;
	clicks: number;
	/** clicks / impressions, 0..1 */
	ctr: number;
	/** spend / clicks, cents */
	avgCpcCents: number;
	orders: number;
	revenueCents: number;
	/** revenue / spend; null with no spend */
	roas?: number | null;
	platformListingId: string;
}
export function ListSponsoredAdListingsItemFromJSON(json: any): ListSponsoredAdListingsItem {
	return ListSponsoredAdListingsItemFromJSONTyped(json, false);
}
export function ListSponsoredAdListingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListSponsoredAdListingsItem {
	if (json == null) return json;
	return {
		'title': json['title'],
		'thumbnail': json['thumbnail'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'campaigns': json['campaigns'],
		'spendCents': json['spendCents'],
		'impressions': json['impressions'],
		'clicks': json['clicks'],
		'ctr': json['ctr'],
		'avgCpcCents': json['avgCpcCents'],
		'orders': json['orders'],
		'revenueCents': json['revenueCents'],
		'roas': json['roas'] ?? undefined,
		'platformListingId': json['platformListingId'],
	};
}
export function ListSponsoredAdListingsItemToJSON(value?: ListSponsoredAdListingsItem | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'thumbnail': value.thumbnail,
		'slug': value.slug,
		'campaigns': value.campaigns,
		'spendCents': value.spendCents,
		'impressions': value.impressions,
		'clicks': value.clicks,
		'ctr': value.ctr,
		'avgCpcCents': value.avgCpcCents,
		'orders': value.orders,
		'revenueCents': value.revenueCents,
		'roas': value.roas,
		'platformListingId': value.platformListingId,
	};
}
