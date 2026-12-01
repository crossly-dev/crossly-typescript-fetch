import { GetWorldRoomFunnelResponseData, GetWorldRoomFunnelResponseDataFromJSON, GetWorldRoomFunnelResponseDataToJSON } from './GetWorldRoomFunnelResponseData.ts';
export interface GetWorldRoomFunnelResponse {
	data: GetWorldRoomFunnelResponseData;
}
export function GetWorldRoomFunnelResponseFromJSON(json: any): GetWorldRoomFunnelResponse {
	return GetWorldRoomFunnelResponseFromJSONTyped(json, false);
}
export function GetWorldRoomFunnelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldRoomFunnelResponse {
	if (json == null) return json;
	return {
		'data': GetWorldRoomFunnelResponseDataFromJSON(json['data']),
	};
}
export function GetWorldRoomFunnelResponseToJSON(value?: GetWorldRoomFunnelResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldRoomFunnelResponseDataToJSON(value.data),
	};
}
