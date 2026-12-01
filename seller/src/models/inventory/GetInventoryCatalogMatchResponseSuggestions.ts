import { exists } from '../../runtime.ts';
export interface GetInventoryCatalogMatchResponseSuggestions {
	[key: string]: object | any;
	id?: string;
	inventoryItemId?: string;
	status?: GetInventoryCatalogMatchResponseSuggestionsStatusEnum;
	source?: GetInventoryCatalogMatchResponseSuggestionsSourceEnum;
	score?: number;
	imageCosine?: number | null;
	titleScore?: number | null;
	reasons?: Array<string>;
	rank?: number;
	createdAt?: Date;
	item?: { [key: string]: object; };
	product?: { [key: string]: object; };
}
export enum GetInventoryCatalogMatchResponseSuggestionsStatusEnum {
	Pending = 'pending',
	Confirmed = 'confirmed',
	Dismissed = 'dismissed',
	Superseded = 'superseded'
}/**
*/
export enum GetInventoryCatalogMatchResponseSuggestionsSourceEnum {
	Identifier = 'identifier',
	Similarity = 'similarity'
}
export function GetInventoryCatalogMatchResponseSuggestionsFromJSON(json: any): GetInventoryCatalogMatchResponseSuggestions {
	return GetInventoryCatalogMatchResponseSuggestionsFromJSONTyped(json, false);
}
export function GetInventoryCatalogMatchResponseSuggestionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryCatalogMatchResponseSuggestions {
	if (json == null) return json;
	return {
			...json,
		'id': json['id'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'status': json['status'] ?? undefined,
		'source': json['source'] ?? undefined,
		'score': json['score'] ?? undefined,
		'imageCosine': json['imageCosine'] ?? undefined,
		'titleScore': json['titleScore'] ?? undefined,
		'reasons': json['reasons'] ?? undefined,
		'rank': json['rank'] ?? undefined,
		'createdAt': !exists(json, 'createdAt') ? undefined : (new Date(json['createdAt'])),
		'item': json['item'] ?? undefined,
		'product': json['product'] ?? undefined,
	};
}
export function GetInventoryCatalogMatchResponseSuggestionsToJSON(value?: GetInventoryCatalogMatchResponseSuggestions | null): any {
	if (value == null) return value;
	return {
			...value,
		'id': value.id,
		'inventoryItemId': value.inventoryItemId,
		'status': value.status,
		'source': value.source,
		'score': value.score,
		'imageCosine': value.imageCosine,
		'titleScore': value.titleScore,
		'reasons': value.reasons,
		'rank': value.rank,
		'createdAt': value.createdAt === undefined ? undefined : (value.createdAt.toISOString()),
		'item': value.item,
		'product': value.product,
	};
}
