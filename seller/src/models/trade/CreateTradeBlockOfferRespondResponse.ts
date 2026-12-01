export interface CreateTradeBlockOfferRespondResponse {
	status: string;
	tradeId?: string | null;
	counterOfferId?: string | null;
	/** Every item was already in the Crossly vault: the owners swapped on accept and the trade is complete. */
	settledInVault?: boolean | null;
}
export function CreateTradeBlockOfferRespondResponseFromJSON(json: any): CreateTradeBlockOfferRespondResponse {
	return CreateTradeBlockOfferRespondResponseFromJSONTyped(json, false);
}
export function CreateTradeBlockOfferRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTradeBlockOfferRespondResponse {
	if (json == null) return json;
	return {
		'status': json['status'],
		'tradeId': json['tradeId'] ?? undefined,
		'counterOfferId': json['counterOfferId'] ?? undefined,
		'settledInVault': json['settledInVault'] ?? undefined,
	};
}
export function CreateTradeBlockOfferRespondResponseToJSON(value?: CreateTradeBlockOfferRespondResponse | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'tradeId': value.tradeId,
		'counterOfferId': value.counterOfferId,
		'settledInVault': value.settledInVault,
	};
}
