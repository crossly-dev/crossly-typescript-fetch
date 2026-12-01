import { GetVaultMarketCreditResponse, GetVaultMarketCreditResponseFromJSON, GetVaultMarketCreditResponseToJSON } from './GetVaultMarketCreditResponse.ts';
export interface CreateVaultMarketCreditRepayResponse {
	paidCents: number;
	loan: GetVaultMarketCreditResponse;
}
export function CreateVaultMarketCreditRepayResponseFromJSON(json: any): CreateVaultMarketCreditRepayResponse {
	return CreateVaultMarketCreditRepayResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketCreditRepayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketCreditRepayResponse {
	if (json == null) return json;
	return {
		'paidCents': json['paidCents'],
		'loan': GetVaultMarketCreditResponseFromJSON(json['loan']),
	};
}
export function CreateVaultMarketCreditRepayResponseToJSON(value?: CreateVaultMarketCreditRepayResponse | null): any {
	if (value == null) return value;
	return {
		'paidCents': value.paidCents,
		'loan': GetVaultMarketCreditResponseToJSON(value.loan),
	};
}
