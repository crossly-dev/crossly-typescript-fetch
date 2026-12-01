import { CreateTcgNftReconcileResponseData, CreateTcgNftReconcileResponseDataFromJSON, CreateTcgNftReconcileResponseDataToJSON } from './CreateTcgNftReconcileResponseData.ts';
export interface CreateTcgNftReconcileResponse {
	data: CreateTcgNftReconcileResponseData;
}
export function CreateTcgNftReconcileResponseFromJSON(json: any): CreateTcgNftReconcileResponse {
	return CreateTcgNftReconcileResponseFromJSONTyped(json, false);
}
export function CreateTcgNftReconcileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgNftReconcileResponse {
	if (json == null) return json;
	return {
		'data': CreateTcgNftReconcileResponseDataFromJSON(json['data']),
	};
}
export function CreateTcgNftReconcileResponseToJSON(value?: CreateTcgNftReconcileResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTcgNftReconcileResponseDataToJSON(value.data),
	};
}
