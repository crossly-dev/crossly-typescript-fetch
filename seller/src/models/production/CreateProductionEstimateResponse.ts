import { CreateProductionEstimateResponseEstimate, CreateProductionEstimateResponseEstimateFromJSON, CreateProductionEstimateResponseEstimateToJSON } from './CreateProductionEstimateResponseEstimate.ts';
export interface CreateProductionEstimateResponse {
	estimate: CreateProductionEstimateResponseEstimate;
}
export function CreateProductionEstimateResponseFromJSON(json: any): CreateProductionEstimateResponse {
	return CreateProductionEstimateResponseFromJSONTyped(json, false);
}
export function CreateProductionEstimateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionEstimateResponse {
	if (json == null) return json;
	return {
		'estimate': CreateProductionEstimateResponseEstimateFromJSON(json['estimate']),
	};
}
export function CreateProductionEstimateResponseToJSON(value?: CreateProductionEstimateResponse | null): any {
	if (value == null) return value;
	return {
		'estimate': CreateProductionEstimateResponseEstimateToJSON(value.estimate),
	};
}
