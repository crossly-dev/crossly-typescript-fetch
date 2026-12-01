export interface CreateListingBulkUpdatePreviewRequestUpdatesCondition {
	set: CreateListingBulkUpdatePreviewRequestUpdatesConditionSetEnum;
}
export enum CreateListingBulkUpdatePreviewRequestUpdatesConditionSetEnum {
	New = 'new',
	Good = 'good',
	LikeNew = 'like_new',
	Fair = 'fair',
	Poor = 'poor',
	Refurbished = 'refurbished'
}
export function CreateListingBulkUpdatePreviewRequestUpdatesConditionFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesCondition {
	return CreateListingBulkUpdatePreviewRequestUpdatesConditionFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesConditionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesCondition {
	if (json == null) return json;
	return {
		'set': json['set'],
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesConditionToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesCondition | null): any {
	if (value == null) return value;
	return {
		'set': value.set,
	};
}
