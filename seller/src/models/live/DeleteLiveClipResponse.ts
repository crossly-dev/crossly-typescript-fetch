import { OkResponse, OkResponseFromJSON, OkResponseToJSON } from '../common/OkResponse.ts';
export interface DeleteLiveClipResponse {
	data: OkResponse;
}
export function DeleteLiveClipResponseFromJSON(json: any): DeleteLiveClipResponse {
	return DeleteLiveClipResponseFromJSONTyped(json, false);
}
export function DeleteLiveClipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteLiveClipResponse {
	if (json == null) return json;
	return {
		'data': OkResponseFromJSON(json['data']),
	};
}
export function DeleteLiveClipResponseToJSON(value?: DeleteLiveClipResponse | null): any {
	if (value == null) return value;
	return {
		'data': OkResponseToJSON(value.data),
	};
}
