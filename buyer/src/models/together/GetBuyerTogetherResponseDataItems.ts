export interface GetBuyerTogetherResponseDataItems {
	id: string;
	slug: string;
	title?: string | null;
	priceCents: number;
	image?: string | null;
	available: boolean;
	addedBy: string;
	up: number;
	down: number;
	myVote: number;
}
export function GetBuyerTogetherResponseDataItemsFromJSON(json: any): GetBuyerTogetherResponseDataItems {
	return GetBuyerTogetherResponseDataItemsFromJSONTyped(json, false);
}
export function GetBuyerTogetherResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerTogetherResponseDataItems {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'title': json['title'] ?? undefined,
		'priceCents': json['priceCents'],
		'image': json['image'] ?? undefined,
		'available': json['available'],
		'addedBy': json['addedBy'],
		'up': json['up'],
		'down': json['down'],
		'myVote': json['myVote'],
	};
}
export function GetBuyerTogetherResponseDataItemsToJSON(value?: GetBuyerTogetherResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'title': value.title,
		'priceCents': value.priceCents,
		'image': value.image,
		'available': value.available,
		'addedBy': value.addedBy,
		'up': value.up,
		'down': value.down,
		'myVote': value.myVote,
	};
}
