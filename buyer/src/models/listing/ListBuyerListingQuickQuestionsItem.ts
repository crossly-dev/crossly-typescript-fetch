export interface ListBuyerListingQuickQuestionsItem {
	key: string;
	text: string;
}
export function ListBuyerListingQuickQuestionsItemFromJSON(json: any): ListBuyerListingQuickQuestionsItem {
	return ListBuyerListingQuickQuestionsItemFromJSONTyped(json, false);
}
export function ListBuyerListingQuickQuestionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerListingQuickQuestionsItem {
	if (json == null) return json;
	return {
		'key': json['key'],
		'text': json['text'],
	};
}
export function ListBuyerListingQuickQuestionsItemToJSON(value?: ListBuyerListingQuickQuestionsItem | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'text': value.text,
	};
}
