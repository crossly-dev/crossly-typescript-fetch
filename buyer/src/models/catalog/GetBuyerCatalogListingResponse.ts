import { exists } from '../../runtime.ts';
import { GetBuyerCatalogListingResponseDescriptionBlocksItem, GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSON, GetBuyerCatalogListingResponseDescriptionBlocksItemToJSON } from './GetBuyerCatalogListingResponseDescriptionBlocksItem.ts';
import { GetBuyerCatalogListingResponseTokenGate, GetBuyerCatalogListingResponseTokenGateFromJSON, GetBuyerCatalogListingResponseTokenGateToJSON } from './GetBuyerCatalogListingResponseTokenGate.ts';
import { GetBuyerCatalogListingResponseVariants, GetBuyerCatalogListingResponseVariantsFromJSON, GetBuyerCatalogListingResponseVariantsToJSON } from './GetBuyerCatalogListingResponseVariants.ts';
export interface GetBuyerCatalogListingResponse {
	slug: string;
	title: string;
	description?: string | null;
	descriptionBlocks: Array<GetBuyerCatalogListingResponseDescriptionBlocksItem>;
	priceCents: number;
	compareAtCents?: number | null;
	currency: string;
	status: string;
	available: boolean;
	quantityAvailable: number;
	variants?: Array<GetBuyerCatalogListingResponseVariants> | null;
	condition?: string | null;
	brand?: string | null;
	size?: string | null;
	color?: Array<string> | null;
	categoryMain?: string | null;
	categorySub?: string | null;
	images: Array<string>;
	sellerUsername?: string | null;
	sellerDisplayName?: string | null;
	listedAt?: string | null;
	tokenGate?: GetBuyerCatalogListingResponseTokenGate | null;
}
export function GetBuyerCatalogListingResponseFromJSON(json: any): GetBuyerCatalogListingResponse {
	return GetBuyerCatalogListingResponseFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingResponse {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'title': json['title'],
		'description': json['description'] ?? undefined,
		'descriptionBlocks': ((json['descriptionBlocks'] as Array<any>).map(GetBuyerCatalogListingResponseDescriptionBlocksItemFromJSON)),
		'priceCents': json['priceCents'],
		'compareAtCents': json['compareAtCents'] ?? undefined,
		'currency': json['currency'],
		'status': json['status'],
		'available': json['available'],
		'quantityAvailable': json['quantityAvailable'],
		'variants': !exists(json, 'variants') ? undefined : (json['variants'] === null ? null : (json['variants'] as Array<any>).map(GetBuyerCatalogListingResponseVariantsFromJSON)),
		'condition': json['condition'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'size': json['size'] ?? undefined,
		'color': json['color'] ?? undefined,
		'categoryMain': json['categoryMain'] ?? undefined,
		'categorySub': json['categorySub'] ?? undefined,
		'images': json['images'],
		'sellerUsername': json['sellerUsername'] ?? undefined,
		'sellerDisplayName': json['sellerDisplayName'] ?? undefined,
		'listedAt': json['listedAt'] ?? undefined,
		'tokenGate': !exists(json, 'tokenGate') ? undefined : GetBuyerCatalogListingResponseTokenGateFromJSON(json['tokenGate']),
	};
}
export function GetBuyerCatalogListingResponseToJSON(value?: GetBuyerCatalogListingResponse | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'title': value.title,
		'description': value.description,
		'descriptionBlocks': ((value.descriptionBlocks as Array<any>).map(GetBuyerCatalogListingResponseDescriptionBlocksItemToJSON)),
		'priceCents': value.priceCents,
		'compareAtCents': value.compareAtCents,
		'currency': value.currency,
		'status': value.status,
		'available': value.available,
		'quantityAvailable': value.quantityAvailable,
		'variants': value.variants === undefined ? undefined : (value.variants === null ? null : (value.variants as Array<any>).map(GetBuyerCatalogListingResponseVariantsToJSON)),
		'condition': value.condition,
		'brand': value.brand,
		'size': value.size,
		'color': value.color,
		'categoryMain': value.categoryMain,
		'categorySub': value.categorySub,
		'images': value.images,
		'sellerUsername': value.sellerUsername,
		'sellerDisplayName': value.sellerDisplayName,
		'listedAt': value.listedAt,
		'tokenGate': GetBuyerCatalogListingResponseTokenGateToJSON(value.tokenGate),
	};
}
