export interface GetWorldManageVisitorResponseDataTopItems {
	itemId: string;
	title?: string | null;
	viewers: number;
	looks: number;
	inspects: number;
}
export function GetWorldManageVisitorResponseDataTopItemsFromJSON(json: any): GetWorldManageVisitorResponseDataTopItems {
	return GetWorldManageVisitorResponseDataTopItemsFromJSONTyped(json, false);
}
export function GetWorldManageVisitorResponseDataTopItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponseDataTopItems {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'title': json['title'] ?? undefined,
		'viewers': json['viewers'],
		'looks': json['looks'],
		'inspects': json['inspects'],
	};
}
export function GetWorldManageVisitorResponseDataTopItemsToJSON(value?: GetWorldManageVisitorResponseDataTopItems | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'title': value.title,
		'viewers': value.viewers,
		'looks': value.looks,
		'inspects': value.inspects,
	};
}
