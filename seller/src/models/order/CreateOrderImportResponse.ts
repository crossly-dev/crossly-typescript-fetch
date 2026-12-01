import { CreateOrderImportResponseResults, CreateOrderImportResponseResultsFromJSON, CreateOrderImportResponseResultsToJSON } from './CreateOrderImportResponseResults.ts';
export interface CreateOrderImportResponse {
	results: Array<CreateOrderImportResponseResults>;
}
export function CreateOrderImportResponseFromJSON(json: any): CreateOrderImportResponse {
	return CreateOrderImportResponseFromJSONTyped(json, false);
}
export function CreateOrderImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderImportResponse {
	if (json == null) return json;
	return {
		'results': ((json['results'] as Array<any>).map(CreateOrderImportResponseResultsFromJSON)),
	};
}
export function CreateOrderImportResponseToJSON(value?: CreateOrderImportResponse | null): any {
	if (value == null) return value;
	return {
		'results': ((value.results as Array<any>).map(CreateOrderImportResponseResultsToJSON)),
	};
}
