import { GetWorldHomePlaceableResponseDataItemsRef, GetWorldHomePlaceableResponseDataItemsRefFromJSON, GetWorldHomePlaceableResponseDataItemsRefToJSON } from './GetWorldHomePlaceableResponseDataItemsRef.ts';
export interface GetWorldHomePlaceableResponseDataItems {
	ref: GetWorldHomePlaceableResponseDataItemsRef;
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
export function GetWorldHomePlaceableResponseDataItemsFromJSON(json: any): GetWorldHomePlaceableResponseDataItems {
	return GetWorldHomePlaceableResponseDataItemsFromJSONTyped(json, false);
}
export function GetWorldHomePlaceableResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHomePlaceableResponseDataItems {
	if (json == null) return json;
	return {
		'ref': GetWorldHomePlaceableResponseDataItemsRefFromJSON(json['ref']),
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
export function GetWorldHomePlaceableResponseDataItemsToJSON(value?: GetWorldHomePlaceableResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'ref': GetWorldHomePlaceableResponseDataItemsRefToJSON(value.ref),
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
