import { UpdateWorldPropertyRentingRequest, UpdateWorldPropertyRentingRequestFromJSON, UpdateWorldPropertyRentingRequestToJSON } from './UpdateWorldPropertyRentingRequest.ts';
export interface UpdateWorldPropertyRentingResponse {
	data: UpdateWorldPropertyRentingRequest;
}
export function UpdateWorldPropertyRentingResponseFromJSON(json: any): UpdateWorldPropertyRentingResponse {
	return UpdateWorldPropertyRentingResponseFromJSONTyped(json, false);
}
export function UpdateWorldPropertyRentingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPropertyRentingResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldPropertyRentingRequestFromJSON(json['data']),
	};
}
export function UpdateWorldPropertyRentingResponseToJSON(value?: UpdateWorldPropertyRentingResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldPropertyRentingRequestToJSON(value.data),
	};
}
