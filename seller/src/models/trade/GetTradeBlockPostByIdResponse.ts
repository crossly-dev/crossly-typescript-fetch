import { GetTradeBlockPostByIdResponsePost, GetTradeBlockPostByIdResponsePostFromJSON, GetTradeBlockPostByIdResponsePostToJSON } from './GetTradeBlockPostByIdResponsePost.ts';
export interface GetTradeBlockPostByIdResponse {
	post: GetTradeBlockPostByIdResponsePost;
}
export function GetTradeBlockPostByIdResponseFromJSON(json: any): GetTradeBlockPostByIdResponse {
	return GetTradeBlockPostByIdResponseFromJSONTyped(json, false);
}
export function GetTradeBlockPostByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTradeBlockPostByIdResponse {
	if (json == null) return json;
	return {
		'post': GetTradeBlockPostByIdResponsePostFromJSON(json['post']),
	};
}
export function GetTradeBlockPostByIdResponseToJSON(value?: GetTradeBlockPostByIdResponse | null): any {
	if (value == null) return value;
	return {
		'post': GetTradeBlockPostByIdResponsePostToJSON(value.post),
	};
}
