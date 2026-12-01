export interface CreateListingBulkAutomationResponseDataSkippedWhy {
	reason: string;
	count: number;
}
export function CreateListingBulkAutomationResponseDataSkippedWhyFromJSON(json: any): CreateListingBulkAutomationResponseDataSkippedWhy {
	return CreateListingBulkAutomationResponseDataSkippedWhyFromJSONTyped(json, false);
}
export function CreateListingBulkAutomationResponseDataSkippedWhyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAutomationResponseDataSkippedWhy {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'count': json['count'],
	};
}
export function CreateListingBulkAutomationResponseDataSkippedWhyToJSON(value?: CreateListingBulkAutomationResponseDataSkippedWhy | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'count': value.count,
	};
}
