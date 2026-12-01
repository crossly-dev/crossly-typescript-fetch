import { GetVaultMarketCreditResponse, GetVaultMarketCreditResponseFromJSON, GetVaultMarketCreditResponseToJSON } from './GetVaultMarketCreditResponse.ts';
export interface CreateVaultMarketAdvanceRelistResponse {
	askId: string;
	matched: boolean;
	loan: GetVaultMarketCreditResponse;
}
export function CreateVaultMarketAdvanceRelistResponseFromJSON(json: any): CreateVaultMarketAdvanceRelistResponse {
	return CreateVaultMarketAdvanceRelistResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketAdvanceRelistResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAdvanceRelistResponse {
	if (json == null) return json;
	return {
		'askId': json['askId'],
		'matched': json['matched'],
		'loan': GetVaultMarketCreditResponseFromJSON(json['loan']),
	};
}
export function CreateVaultMarketAdvanceRelistResponseToJSON(value?: CreateVaultMarketAdvanceRelistResponse | null): any {
	if (value == null) return value;
	return {
		'askId': value.askId,
		'matched': value.matched,
		'loan': GetVaultMarketCreditResponseToJSON(value.loan),
	};
}
