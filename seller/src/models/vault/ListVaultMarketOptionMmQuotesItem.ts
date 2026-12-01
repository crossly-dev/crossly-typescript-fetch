export interface ListVaultMarketOptionMmQuotesItem {
	contractId: string;
	bidOrderId?: string | null;
	askOrderId?: string | null;
	cancelOnDisconnect: boolean;
	heartbeatAt: string;
}
export function ListVaultMarketOptionMmQuotesItemFromJSON(json: any): ListVaultMarketOptionMmQuotesItem {
	return ListVaultMarketOptionMmQuotesItemFromJSONTyped(json, false);
}
export function ListVaultMarketOptionMmQuotesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionMmQuotesItem {
	if (json == null) return json;
	return {
		'contractId': json['contractId'],
		'bidOrderId': json['bidOrderId'] ?? undefined,
		'askOrderId': json['askOrderId'] ?? undefined,
		'cancelOnDisconnect': json['cancelOnDisconnect'],
		'heartbeatAt': json['heartbeatAt'],
	};
}
export function ListVaultMarketOptionMmQuotesItemToJSON(value?: ListVaultMarketOptionMmQuotesItem | null): any {
	if (value == null) return value;
	return {
		'contractId': value.contractId,
		'bidOrderId': value.bidOrderId,
		'askOrderId': value.askOrderId,
		'cancelOnDisconnect': value.cancelOnDisconnect,
		'heartbeatAt': value.heartbeatAt,
	};
}
