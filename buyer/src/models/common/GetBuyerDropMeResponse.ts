import { CreateBuyerDropJoinResponseMe, CreateBuyerDropJoinResponseMeFromJSON, CreateBuyerDropJoinResponseMeToJSON } from './CreateBuyerDropJoinResponseMe.ts';
export interface GetBuyerDropMeResponse {
	me: CreateBuyerDropJoinResponseMe;
}
export function GetBuyerDropMeResponseFromJSON(json: any): GetBuyerDropMeResponse {
	return GetBuyerDropMeResponseFromJSONTyped(json, false);
}
export function GetBuyerDropMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerDropMeResponse {
	if (json == null) return json;
	return {
		'me': CreateBuyerDropJoinResponseMeFromJSON(json['me']),
	};
}
export function GetBuyerDropMeResponseToJSON(value?: GetBuyerDropMeResponse | null): any {
	if (value == null) return value;
	return {
		'me': CreateBuyerDropJoinResponseMeToJSON(value.me),
	};
}
