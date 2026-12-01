export interface BuyerHomeResponseDataPullsShelfItems {
	kind: BuyerHomeResponseDataPullsShelfItemsKindEnum;
	title: string;
	imageUrl?: string | null;
	at: string;
	from?: string | null;
}
export enum BuyerHomeResponseDataPullsShelfItemsKindEnum {
	Lot = 'lot',
	Hit = 'hit'
}
export function BuyerHomeResponseDataPullsShelfItemsFromJSON(json: any): BuyerHomeResponseDataPullsShelfItems {
	return BuyerHomeResponseDataPullsShelfItemsFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataPullsShelfItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataPullsShelfItems {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'at': json['at'],
		'from': json['from'] ?? undefined,
	};
}
export function BuyerHomeResponseDataPullsShelfItemsToJSON(value?: BuyerHomeResponseDataPullsShelfItems | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'at': value.at,
		'from': value.from,
	};
}
