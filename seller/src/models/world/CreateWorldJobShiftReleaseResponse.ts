import { CreateWorldJobShiftReleaseResponseData, CreateWorldJobShiftReleaseResponseDataFromJSON, CreateWorldJobShiftReleaseResponseDataToJSON } from './CreateWorldJobShiftReleaseResponseData.ts';
export interface CreateWorldJobShiftReleaseResponse {
	data: CreateWorldJobShiftReleaseResponseData;
}
export function CreateWorldJobShiftReleaseResponseFromJSON(json: any): CreateWorldJobShiftReleaseResponse {
	return CreateWorldJobShiftReleaseResponseFromJSONTyped(json, false);
}
export function CreateWorldJobShiftReleaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobShiftReleaseResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldJobShiftReleaseResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldJobShiftReleaseResponseToJSON(value?: CreateWorldJobShiftReleaseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldJobShiftReleaseResponseDataToJSON(value.data),
	};
}
