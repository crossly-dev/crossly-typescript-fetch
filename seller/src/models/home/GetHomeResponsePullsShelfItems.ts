export interface GetHomeResponsePullsShelfItems {
	kind: GetHomeResponsePullsShelfItemsKindEnum;
	title: string;
	imageUrl?: string | null;
	at: string;
	from?: string | null;
}
export enum GetHomeResponsePullsShelfItemsKindEnum {
	Lot = 'lot',
	Hit = 'hit'
}
export function GetHomeResponsePullsShelfItemsFromJSON(json: any): GetHomeResponsePullsShelfItems {
	return GetHomeResponsePullsShelfItemsFromJSONTyped(json, false);
}
export function GetHomeResponsePullsShelfItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponsePullsShelfItems {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'at': json['at'],
		'from': json['from'] ?? undefined,
	};
}
export function GetHomeResponsePullsShelfItemsToJSON(value?: GetHomeResponsePullsShelfItems | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'at': value.at,
		'from': value.from,
	};
}
