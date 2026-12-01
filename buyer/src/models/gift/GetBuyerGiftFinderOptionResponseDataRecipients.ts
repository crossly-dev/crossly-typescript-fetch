export interface GetBuyerGiftFinderOptionResponseDataRecipients {
	key: string;
	label: string;
	interests: Array<{ [key: string]: any; }>;
}
export function GetBuyerGiftFinderOptionResponseDataRecipientsFromJSON(json: any): GetBuyerGiftFinderOptionResponseDataRecipients {
	return GetBuyerGiftFinderOptionResponseDataRecipientsFromJSONTyped(json, false);
}
export function GetBuyerGiftFinderOptionResponseDataRecipientsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGiftFinderOptionResponseDataRecipients {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'interests': json['interests'],
	};
}
export function GetBuyerGiftFinderOptionResponseDataRecipientsToJSON(value?: GetBuyerGiftFinderOptionResponseDataRecipients | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'interests': value.interests,
	};
}
