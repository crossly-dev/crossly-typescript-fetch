export interface GetBuyerListingAudioSummaryResponseData {
	text: string;
	audioUrl?: string | null;
	canGenerate: boolean;
}
export function GetBuyerListingAudioSummaryResponseDataFromJSON(json: any): GetBuyerListingAudioSummaryResponseData {
	return GetBuyerListingAudioSummaryResponseDataFromJSONTyped(json, false);
}
export function GetBuyerListingAudioSummaryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingAudioSummaryResponseData {
	if (json == null) return json;
	return {
		'text': json['text'],
		'audioUrl': json['audioUrl'] ?? undefined,
		'canGenerate': json['canGenerate'],
	};
}
export function GetBuyerListingAudioSummaryResponseDataToJSON(value?: GetBuyerListingAudioSummaryResponseData | null): any {
	if (value == null) return value;
	return {
		'text': value.text,
		'audioUrl': value.audioUrl,
		'canGenerate': value.canGenerate,
	};
}
