import { exists } from '../../runtime.ts';
export interface GetWeb3CollectionResponseCollection {
	symbol?: string | null;
	name?: string | null;
	description?: string | null;
	slug?: string | null;
	category?: string | null;
	imageUrl?: string | null;
	verified: boolean;
	hiddenAt?: Date | null;
	discord?: string | null;
	refreshedAt: Date;
	externalUrl?: string | null;
	chain: string;
	contract: string;
	tokenType?: string | null;
	totalSupply?: string | null;
	featuredRank?: number | null;
	firstSeenAt: Date;
	bannerUrl?: string | null;
	twitter?: string | null;
	deployedBlock?: number | null;
	collectors: number;
	indexedAt?: Date | null;
	indexedCount?: number | null;
	imageSource?: string | null;
	bannerSource?: string | null;
	imageThumbUrl?: string | null;
	bannerThumbUrl?: string | null;
	rehostCheckedAt?: Date | null;
	hiddenReason?: string | null;
	hiddenCategory?: string | null;
}
export function GetWeb3CollectionResponseCollectionFromJSON(json: any): GetWeb3CollectionResponseCollection {
	return GetWeb3CollectionResponseCollectionFromJSONTyped(json, false);
}
export function GetWeb3CollectionResponseCollectionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionResponseCollection {
	if (json == null) return json;
	return {
		'symbol': json['symbol'] ?? undefined,
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'slug': json['slug'] ?? undefined,
		'category': json['category'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'verified': json['verified'],
		'hiddenAt': !exists(json, 'hiddenAt') ? undefined : (json['hiddenAt'] === null ? null : new Date(json['hiddenAt'])),
		'discord': json['discord'] ?? undefined,
		'refreshedAt': (new Date(json['refreshedAt'])),
		'externalUrl': json['externalUrl'] ?? undefined,
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenType': json['tokenType'] ?? undefined,
		'totalSupply': json['totalSupply'] ?? undefined,
		'featuredRank': json['featuredRank'] ?? undefined,
		'firstSeenAt': (new Date(json['firstSeenAt'])),
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'twitter': json['twitter'] ?? undefined,
		'deployedBlock': json['deployedBlock'] ?? undefined,
		'collectors': json['collectors'],
		'indexedAt': !exists(json, 'indexedAt') ? undefined : (json['indexedAt'] === null ? null : new Date(json['indexedAt'])),
		'indexedCount': json['indexedCount'] ?? undefined,
		'imageSource': json['imageSource'] ?? undefined,
		'bannerSource': json['bannerSource'] ?? undefined,
		'imageThumbUrl': json['imageThumbUrl'] ?? undefined,
		'bannerThumbUrl': json['bannerThumbUrl'] ?? undefined,
		'rehostCheckedAt': !exists(json, 'rehostCheckedAt') ? undefined : (json['rehostCheckedAt'] === null ? null : new Date(json['rehostCheckedAt'])),
		'hiddenReason': json['hiddenReason'] ?? undefined,
		'hiddenCategory': json['hiddenCategory'] ?? undefined,
	};
}
export function GetWeb3CollectionResponseCollectionToJSON(value?: GetWeb3CollectionResponseCollection | null): any {
	if (value == null) return value;
	return {
		'symbol': value.symbol,
		'name': value.name,
		'description': value.description,
		'slug': value.slug,
		'category': value.category,
		'imageUrl': value.imageUrl,
		'verified': value.verified,
		'hiddenAt': value.hiddenAt === undefined ? undefined : (value.hiddenAt === null ? null : value.hiddenAt.toISOString()),
		'discord': value.discord,
		'refreshedAt': (value.refreshedAt.toISOString()),
		'externalUrl': value.externalUrl,
		'chain': value.chain,
		'contract': value.contract,
		'tokenType': value.tokenType,
		'totalSupply': value.totalSupply,
		'featuredRank': value.featuredRank,
		'firstSeenAt': (value.firstSeenAt.toISOString()),
		'bannerUrl': value.bannerUrl,
		'twitter': value.twitter,
		'deployedBlock': value.deployedBlock,
		'collectors': value.collectors,
		'indexedAt': value.indexedAt === undefined ? undefined : (value.indexedAt === null ? null : value.indexedAt.toISOString()),
		'indexedCount': value.indexedCount,
		'imageSource': value.imageSource,
		'bannerSource': value.bannerSource,
		'imageThumbUrl': value.imageThumbUrl,
		'bannerThumbUrl': value.bannerThumbUrl,
		'rehostCheckedAt': value.rehostCheckedAt === undefined ? undefined : (value.rehostCheckedAt === null ? null : value.rehostCheckedAt.toISOString()),
		'hiddenReason': value.hiddenReason,
		'hiddenCategory': value.hiddenCategory,
	};
}
