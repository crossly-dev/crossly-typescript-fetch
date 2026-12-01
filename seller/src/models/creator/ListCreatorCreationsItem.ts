import { exists } from '../../runtime.ts';
import { ListCreatorCreationsItemEarnings, ListCreatorCreationsItemEarningsFromJSON, ListCreatorCreationsItemEarningsToJSON } from './ListCreatorCreationsItemEarnings.ts';
import { ListCreatorCreationsItemMint, ListCreatorCreationsItemMintFromJSON, ListCreatorCreationsItemMintToJSON } from './ListCreatorCreationsItemMint.ts';
import { ListCreatorCreationsItemRating, ListCreatorCreationsItemRatingFromJSON, ListCreatorCreationsItemRatingToJSON } from './ListCreatorCreationsItemRating.ts';
import { NameObject3, NameObject3FromJSON, NameObject3ToJSON } from '../common/NameObject3.ts';
export interface ListCreatorCreationsItem {
	ref: string;
	format: ListCreatorCreationsItemFormatEnum;
	kind: ListCreatorCreationsItemKindEnum;
	id: string;
	name: string;
	status: ListCreatorCreationsItemStatusEnum;
	collection?: NameObject3 | null;
	rail?: ListCreatorCreationsItemRailEnum;
	priceCents?: number | null;
	priceBaseUnits?: string | null;
	previewImageUrl?: string | null;
	reviewNote?: string | null;
	createdAt: string;
	updatedAt: string;
	earnings: Array<ListCreatorCreationsItemEarnings>;
	rating?: ListCreatorCreationsItemRating | null;
	mint: ListCreatorCreationsItemMint;
	/** The source has an active flag (wearable / decor cosmetics), so it can be paused and resumed. */
	canPause: boolean;
	/** The buyer-side catalogue id when it differs from `id` (a template wearable's on-sale colourway). */
	listingId?: string | null;
}
export enum ListCreatorCreationsItemFormatEnum {
	Wearable = 'wearable',
	Model = 'model',
	Decor = 'decor',
	Interactive = 'interactive',
	Card = 'card',
	ClassicGame = 'classic_game',
	CardGame = 'card_game'
}/**
*/
export enum ListCreatorCreationsItemKindEnum {
	Item = 'item',
	Decor = 'decor',
	Interactive = 'interactive',
	Card = 'card',
	Game = 'game'
}/**
*/
export enum ListCreatorCreationsItemStatusEnum {
	Draft = 'draft',
	Live = 'live',
	Paused = 'paused',
	InReview = 'in_review',
	ChangesRequested = 'changes_requested',
	Rejected = 'rejected',
	Retired = 'retired'
}/**
*/
export enum ListCreatorCreationsItemRailEnum {
	Cash = 'cash',
	Cosm = 'cosm'
}
export function ListCreatorCreationsItemFromJSON(json: any): ListCreatorCreationsItem {
	return ListCreatorCreationsItemFromJSONTyped(json, false);
}
export function ListCreatorCreationsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCreationsItem {
	if (json == null) return json;
	return {
		'ref': json['ref'],
		'format': json['format'],
		'kind': json['kind'],
		'id': json['id'],
		'name': json['name'],
		'status': json['status'],
		'collection': !exists(json, 'collection') ? undefined : NameObject3FromJSON(json['collection']),
		'rail': json['rail'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
		'priceBaseUnits': json['priceBaseUnits'] ?? undefined,
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'reviewNote': json['reviewNote'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'earnings': ((json['earnings'] as Array<any>).map(ListCreatorCreationsItemEarningsFromJSON)),
		'rating': !exists(json, 'rating') ? undefined : ListCreatorCreationsItemRatingFromJSON(json['rating']),
		'mint': ListCreatorCreationsItemMintFromJSON(json['mint']),
		'canPause': json['canPause'],
		'listingId': json['listingId'] ?? undefined,
	};
}
export function ListCreatorCreationsItemToJSON(value?: ListCreatorCreationsItem | null): any {
	if (value == null) return value;
	return {
		'ref': value.ref,
		'format': value.format,
		'kind': value.kind,
		'id': value.id,
		'name': value.name,
		'status': value.status,
		'collection': NameObject3ToJSON(value.collection),
		'rail': value.rail,
		'priceCents': value.priceCents,
		'priceBaseUnits': value.priceBaseUnits,
		'previewImageUrl': value.previewImageUrl,
		'reviewNote': value.reviewNote,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'earnings': ((value.earnings as Array<any>).map(ListCreatorCreationsItemEarningsToJSON)),
		'rating': ListCreatorCreationsItemRatingToJSON(value.rating),
		'mint': ListCreatorCreationsItemMintToJSON(value.mint),
		'canPause': value.canPause,
		'listingId': value.listingId,
	};
}
