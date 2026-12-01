export interface GetTradeBlockPostByIdResponsePost {
	items: Array<any>;
	openOfferCount: number;
}
export function GetTradeBlockPostByIdResponsePostFromJSON(json: any): GetTradeBlockPostByIdResponsePost {
	return GetTradeBlockPostByIdResponsePostFromJSONTyped(json, false);
}
export function GetTradeBlockPostByIdResponsePostFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTradeBlockPostByIdResponsePost {
	if (json == null) return json;
	return {
		'items': json['items'],
		'openOfferCount': json['openOfferCount'],
	};
}
export function GetTradeBlockPostByIdResponsePostToJSON(value?: GetTradeBlockPostByIdResponsePost | null): any {
	if (value == null) return value;
	return {
		'items': value.items,
		'openOfferCount': value.openOfferCount,
	};
}
