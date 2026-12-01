import { CreateListingBulkUpdatePreviewResponseRejectsReasons, CreateListingBulkUpdatePreviewResponseRejectsReasonsFromJSON, CreateListingBulkUpdatePreviewResponseRejectsReasonsToJSON } from './CreateListingBulkUpdatePreviewResponseRejectsReasons.ts';
export interface CreateListingBulkUpdatePreviewResponseRejects {
	listings: number;
	reasons: Array<CreateListingBulkUpdatePreviewResponseRejectsReasons>;
}
export function CreateListingBulkUpdatePreviewResponseRejectsFromJSON(json: any): CreateListingBulkUpdatePreviewResponseRejects {
	return CreateListingBulkUpdatePreviewResponseRejectsFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewResponseRejectsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewResponseRejects {
	if (json == null) return json;
	return {
		'listings': json['listings'],
		'reasons': ((json['reasons'] as Array<any>).map(CreateListingBulkUpdatePreviewResponseRejectsReasonsFromJSON)),
	};
}
export function CreateListingBulkUpdatePreviewResponseRejectsToJSON(value?: CreateListingBulkUpdatePreviewResponseRejects | null): any {
	if (value == null) return value;
	return {
		'listings': value.listings,
		'reasons': ((value.reasons as Array<any>).map(CreateListingBulkUpdatePreviewResponseRejectsReasonsToJSON)),
	};
}
