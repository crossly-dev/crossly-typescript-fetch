export interface ListWeb3RankingsItem {
	rank: number;
	chain: string;
	contract: string;
	name?: string | null;
	slug?: string | null;
	imageUrl?: string | null;
	verified: boolean;
	volumeWei: string;
	sales: number;
	/** Volume change against the window before, as a fraction (0.25 = +25%); null with no prior volume. */
	change?: number | null;
	floorWei?: string | null;
}
export function ListWeb3RankingsItemFromJSON(json: any): ListWeb3RankingsItem {
	return ListWeb3RankingsItemFromJSONTyped(json, false);
}
export function ListWeb3RankingsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWeb3RankingsItem {
	if (json == null) return json;
	return {
		'rank': json['rank'],
		'chain': json['chain'],
		'contract': json['contract'],
		'name': json['name'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'verified': json['verified'],
		'volumeWei': json['volumeWei'],
		'sales': json['sales'],
		'change': json['change'] ?? undefined,
		'floorWei': json['floorWei'] ?? undefined,
	};
}
export function ListWeb3RankingsItemToJSON(value?: ListWeb3RankingsItem | null): any {
	if (value == null) return value;
	return {
		'rank': value.rank,
		'chain': value.chain,
		'contract': value.contract,
		'name': value.name,
		'slug': value.slug,
		'imageUrl': value.imageUrl,
		'verified': value.verified,
		'volumeWei': value.volumeWei,
		'sales': value.sales,
		'change': value.change,
		'floorWei': value.floorWei,
	};
}
