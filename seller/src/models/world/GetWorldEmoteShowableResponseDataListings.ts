import { GetWorldEmoteShowableResponseDataListingsRef, GetWorldEmoteShowableResponseDataListingsRefFromJSON, GetWorldEmoteShowableResponseDataListingsRefToJSON } from './GetWorldEmoteShowableResponseDataListingsRef.ts';
export interface GetWorldEmoteShowableResponseDataListings {
	ref: GetWorldEmoteShowableResponseDataListingsRef;
	title: string;
	imageUrl?: string | null;
	priceCents?: number | null;
}
export function GetWorldEmoteShowableResponseDataListingsFromJSON(json: any): GetWorldEmoteShowableResponseDataListings {
	return GetWorldEmoteShowableResponseDataListingsFromJSONTyped(json, false);
}
export function GetWorldEmoteShowableResponseDataListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEmoteShowableResponseDataListings {
	if (json == null) return json;
	return {
		'ref': GetWorldEmoteShowableResponseDataListingsRefFromJSON(json['ref']),
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'priceCents': json['priceCents'] ?? undefined,
	};
}
export function GetWorldEmoteShowableResponseDataListingsToJSON(value?: GetWorldEmoteShowableResponseDataListings | null): any {
	if (value == null) return value;
	return {
		'ref': GetWorldEmoteShowableResponseDataListingsRefToJSON(value.ref),
		'title': value.title,
		'imageUrl': value.imageUrl,
		'priceCents': value.priceCents,
	};
}
