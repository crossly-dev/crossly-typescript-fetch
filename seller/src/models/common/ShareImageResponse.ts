import { ShareImageResponseData, ShareImageResponseDataFromJSON, ShareImageResponseDataToJSON } from './ShareImageResponseData.ts';
export interface ShareImageResponse {
	data: ShareImageResponseData;
}
export function ShareImageResponseFromJSON(json: any): ShareImageResponse {
	return ShareImageResponseFromJSONTyped(json, false);
}
export function ShareImageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ShareImageResponse {
	if (json == null) return json;
	return {
		'data': ShareImageResponseDataFromJSON(json['data']),
	};
}
export function ShareImageResponseToJSON(value?: ShareImageResponse | null): any {
	if (value == null) return value;
	return {
		'data': ShareImageResponseDataToJSON(value.data),
	};
}
