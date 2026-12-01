import { CreateDetectedEventSimulateResponseData, CreateDetectedEventSimulateResponseDataFromJSON, CreateDetectedEventSimulateResponseDataToJSON } from './CreateDetectedEventSimulateResponseData.ts';
export interface CreateDetectedEventSimulateResponse {
	data: CreateDetectedEventSimulateResponseData;
}
export function CreateDetectedEventSimulateResponseFromJSON(json: any): CreateDetectedEventSimulateResponse {
	return CreateDetectedEventSimulateResponseFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponse {
	if (json == null) return json;
	return {
		'data': CreateDetectedEventSimulateResponseDataFromJSON(json['data']),
	};
}
export function CreateDetectedEventSimulateResponseToJSON(value?: CreateDetectedEventSimulateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDetectedEventSimulateResponseDataToJSON(value.data),
	};
}
