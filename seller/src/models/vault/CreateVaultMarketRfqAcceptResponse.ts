import { ListVaultMarketRfqItem, ListVaultMarketRfqItemFromJSON, ListVaultMarketRfqItemToJSON } from './ListVaultMarketRfqItem.ts';
export interface CreateVaultMarketRfqAcceptResponse {
	rfq: ListVaultMarketRfqItem;
	blockId?: string | null;
	filled: number;
	tradeIds: Array<string>;
	reason?: string | null;
}
export function CreateVaultMarketRfqAcceptResponseFromJSON(json: any): CreateVaultMarketRfqAcceptResponse {
	return CreateVaultMarketRfqAcceptResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketRfqAcceptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketRfqAcceptResponse {
	if (json == null) return json;
	return {
		'rfq': ListVaultMarketRfqItemFromJSON(json['rfq']),
		'blockId': json['blockId'] ?? undefined,
		'filled': json['filled'],
		'tradeIds': json['tradeIds'],
		'reason': json['reason'] ?? undefined,
	};
}
export function CreateVaultMarketRfqAcceptResponseToJSON(value?: CreateVaultMarketRfqAcceptResponse | null): any {
	if (value == null) return value;
	return {
		'rfq': ListVaultMarketRfqItemToJSON(value.rfq),
		'blockId': value.blockId,
		'filled': value.filled,
		'tradeIds': value.tradeIds,
		'reason': value.reason,
	};
}
