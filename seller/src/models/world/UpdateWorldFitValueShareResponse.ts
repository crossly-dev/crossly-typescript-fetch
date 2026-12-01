import { UpdateWorldFitValueShareRequest, UpdateWorldFitValueShareRequestFromJSON, UpdateWorldFitValueShareRequestToJSON } from './UpdateWorldFitValueShareRequest.ts';
export interface UpdateWorldFitValueShareResponse {
	data: UpdateWorldFitValueShareRequest;
}
export function UpdateWorldFitValueShareResponseFromJSON(json: any): UpdateWorldFitValueShareResponse {
	return UpdateWorldFitValueShareResponseFromJSONTyped(json, false);
}
export function UpdateWorldFitValueShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldFitValueShareResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldFitValueShareRequestFromJSON(json['data']),
	};
}
export function UpdateWorldFitValueShareResponseToJSON(value?: UpdateWorldFitValueShareResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldFitValueShareRequestToJSON(value.data),
	};
}
