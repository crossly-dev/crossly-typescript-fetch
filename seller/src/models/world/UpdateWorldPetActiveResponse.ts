import { UpdateWorldPetActiveResponseData, UpdateWorldPetActiveResponseDataFromJSON, UpdateWorldPetActiveResponseDataToJSON } from './UpdateWorldPetActiveResponseData.ts';
export interface UpdateWorldPetActiveResponse {
	data: UpdateWorldPetActiveResponseData;
}
export function UpdateWorldPetActiveResponseFromJSON(json: any): UpdateWorldPetActiveResponse {
	return UpdateWorldPetActiveResponseFromJSONTyped(json, false);
}
export function UpdateWorldPetActiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPetActiveResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldPetActiveResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldPetActiveResponseToJSON(value?: UpdateWorldPetActiveResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldPetActiveResponseDataToJSON(value.data),
	};
}
