import { TcgResponseData, TcgResponseDataFromJSON, TcgResponseDataToJSON } from './TcgResponseData.ts';
export interface TcgResponse {
	data: TcgResponseData;
}
export function TcgResponseFromJSON(json: any): TcgResponse {
	return TcgResponseFromJSONTyped(json, false);
}
export function TcgResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): TcgResponse {
	if (json == null) return json;
	return {
		'data': TcgResponseDataFromJSON(json['data']),
	};
}
export function TcgResponseToJSON(value?: TcgResponse | null): any {
	if (value == null) return value;
	return {
		'data': TcgResponseDataToJSON(value.data),
	};
}
