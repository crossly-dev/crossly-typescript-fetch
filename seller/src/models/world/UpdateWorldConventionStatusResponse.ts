import { UpdateWorldConventionStatusRequest, UpdateWorldConventionStatusRequestFromJSON, UpdateWorldConventionStatusRequestToJSON } from './UpdateWorldConventionStatusRequest.ts';
export interface UpdateWorldConventionStatusResponse {
	data: UpdateWorldConventionStatusRequest;
}
export function UpdateWorldConventionStatusResponseFromJSON(json: any): UpdateWorldConventionStatusResponse {
	return UpdateWorldConventionStatusResponseFromJSONTyped(json, false);
}
export function UpdateWorldConventionStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldConventionStatusResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldConventionStatusRequestFromJSON(json['data']),
	};
}
export function UpdateWorldConventionStatusResponseToJSON(value?: UpdateWorldConventionStatusResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldConventionStatusRequestToJSON(value.data),
	};
}
