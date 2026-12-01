import { GetVaultMarketPredictionEventResponse, GetVaultMarketPredictionEventResponseFromJSON, GetVaultMarketPredictionEventResponseToJSON } from './GetVaultMarketPredictionEventResponse.ts';
import { ListVaultMarketPredictionConversionsItem, ListVaultMarketPredictionConversionsItemFromJSON, ListVaultMarketPredictionConversionsItemToJSON } from './ListVaultMarketPredictionConversionsItem.ts';
export interface CreateVaultMarketPredictionConversionResponse {
	conversion: ListVaultMarketPredictionConversionsItem;
	event: GetVaultMarketPredictionEventResponse;
}
export function CreateVaultMarketPredictionConversionResponseFromJSON(json: any): CreateVaultMarketPredictionConversionResponse {
	return CreateVaultMarketPredictionConversionResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionConversionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionConversionResponse {
	if (json == null) return json;
	return {
		'conversion': ListVaultMarketPredictionConversionsItemFromJSON(json['conversion']),
		'event': GetVaultMarketPredictionEventResponseFromJSON(json['event']),
	};
}
export function CreateVaultMarketPredictionConversionResponseToJSON(value?: CreateVaultMarketPredictionConversionResponse | null): any {
	if (value == null) return value;
	return {
		'conversion': ListVaultMarketPredictionConversionsItemToJSON(value.conversion),
		'event': GetVaultMarketPredictionEventResponseToJSON(value.event),
	};
}
