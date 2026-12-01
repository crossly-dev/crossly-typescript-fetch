export interface CreateVaultMarketPredictionComboRfqQuoteResponse {
	id: string;
	rfqId: string;
	priceCents: number;
	firmUntil: string;
	status: string;
}
export function CreateVaultMarketPredictionComboRfqQuoteResponseFromJSON(json: any): CreateVaultMarketPredictionComboRfqQuoteResponse {
	return CreateVaultMarketPredictionComboRfqQuoteResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionComboRfqQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionComboRfqQuoteResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'rfqId': json['rfqId'],
		'priceCents': json['priceCents'],
		'firmUntil': json['firmUntil'],
		'status': json['status'],
	};
}
export function CreateVaultMarketPredictionComboRfqQuoteResponseToJSON(value?: CreateVaultMarketPredictionComboRfqQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'rfqId': value.rfqId,
		'priceCents': value.priceCents,
		'firmUntil': value.firmUntil,
		'status': value.status,
	};
}
