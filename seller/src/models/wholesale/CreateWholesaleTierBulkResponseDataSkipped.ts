export interface CreateWholesaleTierBulkResponseDataSkipped {
	platformListingId: string;
	reason: string;
}
export function CreateWholesaleTierBulkResponseDataSkippedFromJSON(json: any): CreateWholesaleTierBulkResponseDataSkipped {
	return CreateWholesaleTierBulkResponseDataSkippedFromJSONTyped(json, false);
}
export function CreateWholesaleTierBulkResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleTierBulkResponseDataSkipped {
	if (json == null) return json;
	return {
		'platformListingId': json['platformListingId'],
		'reason': json['reason'],
	};
}
export function CreateWholesaleTierBulkResponseDataSkippedToJSON(value?: CreateWholesaleTierBulkResponseDataSkipped | null): any {
	if (value == null) return value;
	return {
		'platformListingId': value.platformListingId,
		'reason': value.reason,
	};
}
