import { GetVaultMarketCreditResponse, GetVaultMarketCreditResponseFromJSON, GetVaultMarketCreditResponseToJSON } from './GetVaultMarketCreditResponse.ts';
export interface CreateVaultMarketLoanUnitSellResponse {
	askId: string;
	matched: boolean;
	floorCents: number;
	loan: GetVaultMarketCreditResponse;
}
export function CreateVaultMarketLoanUnitSellResponseFromJSON(json: any): CreateVaultMarketLoanUnitSellResponse {
	return CreateVaultMarketLoanUnitSellResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketLoanUnitSellResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketLoanUnitSellResponse {
	if (json == null) return json;
	return {
		'askId': json['askId'],
		'matched': json['matched'],
		'floorCents': json['floorCents'],
		'loan': GetVaultMarketCreditResponseFromJSON(json['loan']),
	};
}
export function CreateVaultMarketLoanUnitSellResponseToJSON(value?: CreateVaultMarketLoanUnitSellResponse | null): any {
	if (value == null) return value;
	return {
		'askId': value.askId,
		'matched': value.matched,
		'floorCents': value.floorCents,
		'loan': GetVaultMarketCreditResponseToJSON(value.loan),
	};
}
