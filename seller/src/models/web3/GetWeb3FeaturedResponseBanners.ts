export interface GetWeb3FeaturedResponseBanners {
	/** Set when an admin chose it; absent on the hot-collections fallback. */
	featuredId?: string | null;
	headline?: string | null;
	subline?: string | null;
	chain: string;
	contract: string;
	/** Readable URL segment (migration 0382); null for a nameless collection. */
	slug?: string | null;
	name?: string | null;
	imageUrl?: string | null;
	bannerUrl?: string | null;
	/** Our first-paint webps (migration 0385); null until the image is rehosted. */
	imageThumbUrl?: string | null;
	bannerThumbUrl?: string | null;
	verified: boolean;
	totalSupply?: string | null;
	category?: string | null;
	floorWei?: string | null;
	listed: number;
	volumeWei: string;
	sales: number;
	favorites: number;
}
export function GetWeb3FeaturedResponseBannersFromJSON(json: any): GetWeb3FeaturedResponseBanners {
	return GetWeb3FeaturedResponseBannersFromJSONTyped(json, false);
}
export function GetWeb3FeaturedResponseBannersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3FeaturedResponseBanners {
	if (json == null) return json;
	return {
		'featuredId': json['featuredId'] ?? undefined,
		'headline': json['headline'] ?? undefined,
		'subline': json['subline'] ?? undefined,
		'chain': json['chain'],
		'contract': json['contract'],
		'slug': json['slug'] ?? undefined,
		'name': json['name'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'imageThumbUrl': json['imageThumbUrl'] ?? undefined,
		'bannerThumbUrl': json['bannerThumbUrl'] ?? undefined,
		'verified': json['verified'],
		'totalSupply': json['totalSupply'] ?? undefined,
		'category': json['category'] ?? undefined,
		'floorWei': json['floorWei'] ?? undefined,
		'listed': json['listed'],
		'volumeWei': json['volumeWei'],
		'sales': json['sales'],
		'favorites': json['favorites'],
	};
}
export function GetWeb3FeaturedResponseBannersToJSON(value?: GetWeb3FeaturedResponseBanners | null): any {
	if (value == null) return value;
	return {
		'featuredId': value.featuredId,
		'headline': value.headline,
		'subline': value.subline,
		'chain': value.chain,
		'contract': value.contract,
		'slug': value.slug,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'bannerUrl': value.bannerUrl,
		'imageThumbUrl': value.imageThumbUrl,
		'bannerThumbUrl': value.bannerThumbUrl,
		'verified': value.verified,
		'totalSupply': value.totalSupply,
		'category': value.category,
		'floorWei': value.floorWei,
		'listed': value.listed,
		'volumeWei': value.volumeWei,
		'sales': value.sales,
		'favorites': value.favorites,
	};
}
