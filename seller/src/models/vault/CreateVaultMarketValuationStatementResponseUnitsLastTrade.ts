/** The newest eligible trade in this book key on or before the statement day. */
export interface CreateVaultMarketValuationStatementResponseUnitsLastTrade {
	cents: number;
	at: string;
}
export function CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSON(json: any): CreateVaultMarketValuationStatementResponseUnitsLastTrade {
	return CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSONTyped(json, false);
}
export function CreateVaultMarketValuationStatementResponseUnitsLastTradeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseUnitsLastTrade {
	if (json == null) return json;
	return {
		'cents': json['cents'],
		'at': json['at'],
	};
}
export function CreateVaultMarketValuationStatementResponseUnitsLastTradeToJSON(value?: CreateVaultMarketValuationStatementResponseUnitsLastTrade | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'at': value.at,
	};
}
