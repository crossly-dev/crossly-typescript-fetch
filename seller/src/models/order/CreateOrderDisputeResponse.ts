import { CreateOrderPackScanRequest, CreateOrderPackScanRequestFromJSON, CreateOrderPackScanRequestToJSON } from './CreateOrderPackScanRequest.ts';
export interface CreateOrderDisputeResponse {
	error: CreateOrderPackScanRequest;
}
export function CreateOrderDisputeResponseFromJSON(json: any): CreateOrderDisputeResponse {
	return CreateOrderDisputeResponseFromJSONTyped(json, false);
}
export function CreateOrderDisputeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderDisputeResponse {
	if (json == null) return json;
	return {
		'error': CreateOrderPackScanRequestFromJSON(json['error']),
	};
}
export function CreateOrderDisputeResponseToJSON(value?: CreateOrderDisputeResponse | null): any {
	if (value == null) return value;
	return {
		'error': CreateOrderPackScanRequestToJSON(value.error),
	};
}
