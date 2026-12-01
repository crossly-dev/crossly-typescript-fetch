export interface GetTradeBlockPostResponse {
	posts: Array<any>;
}
export function GetTradeBlockPostResponseFromJSON(json: any): GetTradeBlockPostResponse {
	return GetTradeBlockPostResponseFromJSONTyped(json, false);
}
export function GetTradeBlockPostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTradeBlockPostResponse {
	if (json == null) return json;
	return {
		'posts': json['posts'],
	};
}
export function GetTradeBlockPostResponseToJSON(value?: GetTradeBlockPostResponse | null): any {
	if (value == null) return value;
	return {
		'posts': value.posts,
	};
}
