import { GetBuyerFitVocabularyResponseDataKinds, GetBuyerFitVocabularyResponseDataKindsFromJSON, GetBuyerFitVocabularyResponseDataKindsToJSON } from './GetBuyerFitVocabularyResponseDataKinds.ts';
export interface GetBuyerFitVocabularyResponseData {
	kinds: Array<GetBuyerFitVocabularyResponseDataKinds>;
}
export function GetBuyerFitVocabularyResponseDataFromJSON(json: any): GetBuyerFitVocabularyResponseData {
	return GetBuyerFitVocabularyResponseDataFromJSONTyped(json, false);
}
export function GetBuyerFitVocabularyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerFitVocabularyResponseData {
	if (json == null) return json;
	return {
		'kinds': ((json['kinds'] as Array<any>).map(GetBuyerFitVocabularyResponseDataKindsFromJSON)),
	};
}
export function GetBuyerFitVocabularyResponseDataToJSON(value?: GetBuyerFitVocabularyResponseData | null): any {
	if (value == null) return value;
	return {
		'kinds': ((value.kinds as Array<any>).map(GetBuyerFitVocabularyResponseDataKindsToJSON)),
	};
}
