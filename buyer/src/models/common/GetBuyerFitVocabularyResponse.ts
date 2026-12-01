import { GetBuyerFitVocabularyResponseData, GetBuyerFitVocabularyResponseDataFromJSON, GetBuyerFitVocabularyResponseDataToJSON } from './GetBuyerFitVocabularyResponseData.ts';
export interface GetBuyerFitVocabularyResponse {
	data: GetBuyerFitVocabularyResponseData;
}
export function GetBuyerFitVocabularyResponseFromJSON(json: any): GetBuyerFitVocabularyResponse {
	return GetBuyerFitVocabularyResponseFromJSONTyped(json, false);
}
export function GetBuyerFitVocabularyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerFitVocabularyResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerFitVocabularyResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerFitVocabularyResponseToJSON(value?: GetBuyerFitVocabularyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerFitVocabularyResponseDataToJSON(value.data),
	};
}
