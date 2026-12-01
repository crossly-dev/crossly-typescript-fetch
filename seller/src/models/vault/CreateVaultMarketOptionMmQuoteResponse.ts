import { OrderIdError, OrderIdErrorFromJSON, OrderIdErrorToJSON } from '../common/OrderIdError.ts';
export interface CreateVaultMarketOptionMmQuoteResponse {
	contractId: string;
	bid: OrderIdError;
	ask: OrderIdError;
}
export function CreateVaultMarketOptionMmQuoteResponseFromJSON(json: any): CreateVaultMarketOptionMmQuoteResponse {
	return CreateVaultMarketOptionMmQuoteResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionMmQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionMmQuoteResponse {
	if (json == null) return json;
	return {
		'contractId': json['contractId'],
		'bid': OrderIdErrorFromJSON(json['bid']),
		'ask': OrderIdErrorFromJSON(json['ask']),
	};
}
export function CreateVaultMarketOptionMmQuoteResponseToJSON(value?: CreateVaultMarketOptionMmQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'contractId': value.contractId,
		'bid': OrderIdErrorToJSON(value.bid),
		'ask': OrderIdErrorToJSON(value.ask),
	};
}
