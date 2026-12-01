export interface GetWorldManageVisitorResponseDataWants {
	itemId: string;
	title?: string | null;
	wants: number;
}
export function GetWorldManageVisitorResponseDataWantsFromJSON(json: any): GetWorldManageVisitorResponseDataWants {
	return GetWorldManageVisitorResponseDataWantsFromJSONTyped(json, false);
}
export function GetWorldManageVisitorResponseDataWantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageVisitorResponseDataWants {
	if (json == null) return json;
	return {
		'itemId': json['itemId'],
		'title': json['title'] ?? undefined,
		'wants': json['wants'],
	};
}
export function GetWorldManageVisitorResponseDataWantsToJSON(value?: GetWorldManageVisitorResponseDataWants | null): any {
	if (value == null) return value;
	return {
		'itemId': value.itemId,
		'title': value.title,
		'wants': value.wants,
	};
}
