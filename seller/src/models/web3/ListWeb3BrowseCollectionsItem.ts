export interface ListWeb3BrowseCollectionsItem {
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
export function ListWeb3BrowseCollectionsItemFromJSON(json: any): ListWeb3BrowseCollectionsItem {
	return ListWeb3BrowseCollectionsItemFromJSONTyped(json, false);
}
export function ListWeb3BrowseCollectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3BrowseCollectionsItem {
	if (json == null) return json;
	return {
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
export function ListWeb3BrowseCollectionsItemToJSON(value?: ListWeb3BrowseCollectionsItem | null): any {
	if (value == null) return value;
	return {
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
