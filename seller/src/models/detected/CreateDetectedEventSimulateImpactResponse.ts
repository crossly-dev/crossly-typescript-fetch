import { CreateDetectedEventSimulateImpactResponseData, CreateDetectedEventSimulateImpactResponseDataFromJSON, CreateDetectedEventSimulateImpactResponseDataToJSON } from './CreateDetectedEventSimulateImpactResponseData.ts';
export interface CreateDetectedEventSimulateImpactResponse {
	data: CreateDetectedEventSimulateImpactResponseData;
}
export function CreateDetectedEventSimulateImpactResponseFromJSON(json: any): CreateDetectedEventSimulateImpactResponse {
	return CreateDetectedEventSimulateImpactResponseFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateImpactResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponse {
	if (json == null) return json;
	return {
		'data': CreateDetectedEventSimulateImpactResponseDataFromJSON(json['data']),
	};
}
export function CreateDetectedEventSimulateImpactResponseToJSON(value?: CreateDetectedEventSimulateImpactResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDetectedEventSimulateImpactResponseDataToJSON(value.data),
	};
}
