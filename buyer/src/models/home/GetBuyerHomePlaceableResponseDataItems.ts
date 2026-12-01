import { GetBuyerHomePlaceableResponseDataItemsRef, GetBuyerHomePlaceableResponseDataItemsRefFromJSON, GetBuyerHomePlaceableResponseDataItemsRefToJSON } from './GetBuyerHomePlaceableResponseDataItemsRef.ts';
export interface GetBuyerHomePlaceableResponseDataItems {
	ref: GetBuyerHomePlaceableResponseDataItemsRef;
	title: string;
	imageUrl?: string | null;
	grade?: string | null;
	listed: boolean;
	model?: string | null;
	crossly?: boolean | null;
	space?: string | null;
	market?: string | null;
	object?: string | null;
}
export function GetBuyerHomePlaceableResponseDataItemsFromJSON(json: any): GetBuyerHomePlaceableResponseDataItems {
	return GetBuyerHomePlaceableResponseDataItemsFromJSONTyped(json, false);
}
export function GetBuyerHomePlaceableResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePlaceableResponseDataItems {
	if (json == null) return json;
	return {
		'ref': GetBuyerHomePlaceableResponseDataItemsRefFromJSON(json['ref']),
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'grade': json['grade'] ?? undefined,
		'listed': json['listed'],
		'model': json['model'] ?? undefined,
		'crossly': json['crossly'] ?? undefined,
		'space': json['space'] ?? undefined,
		'market': json['market'] ?? undefined,
		'object': json['object'] ?? undefined,
	};
}
export function GetBuyerHomePlaceableResponseDataItemsToJSON(value?: GetBuyerHomePlaceableResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'ref': GetBuyerHomePlaceableResponseDataItemsRefToJSON(value.ref),
		'title': value.title,
		'imageUrl': value.imageUrl,
		'grade': value.grade,
		'listed': value.listed,
		'model': value.model,
		'crossly': value.crossly,
		'space': value.space,
		'market': value.market,
		'object': value.object,
	};
}
