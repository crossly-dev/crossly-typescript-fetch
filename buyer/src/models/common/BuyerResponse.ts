import { DeleteBuyerAgentSessionResponse, DeleteBuyerAgentSessionResponseFromJSON, DeleteBuyerAgentSessionResponseToJSON } from '../agent/DeleteBuyerAgentSessionResponse.ts';
export interface BuyerResponse {
	data: DeleteBuyerAgentSessionResponse;
}
export function BuyerResponseFromJSON(json: any): BuyerResponse {
	return BuyerResponseFromJSONTyped(json, false);
}
export function BuyerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerResponse {
	if (json == null) return json;
	return {
		'data': DeleteBuyerAgentSessionResponseFromJSON(json['data']),
	};
}
export function BuyerResponseToJSON(value?: BuyerResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteBuyerAgentSessionResponseToJSON(value.data),
	};
}
