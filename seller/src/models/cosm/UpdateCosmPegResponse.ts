import { UpdateCosmPegResponseData, UpdateCosmPegResponseDataFromJSON, UpdateCosmPegResponseDataToJSON } from './UpdateCosmPegResponseData.ts';
export interface UpdateCosmPegResponse {
	data: UpdateCosmPegResponseData;
}
export function UpdateCosmPegResponseFromJSON(json: any): UpdateCosmPegResponse {
	return UpdateCosmPegResponseFromJSONTyped(json, false);
}
export function UpdateCosmPegResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmPegResponse {
	if (json == null) return json;
	return {
		'data': UpdateCosmPegResponseDataFromJSON(json['data']),
	};
}
export function UpdateCosmPegResponseToJSON(value?: UpdateCosmPegResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateCosmPegResponseDataToJSON(value.data),
	};
}
