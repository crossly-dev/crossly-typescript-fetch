export interface CreateListingBulkDeleteResponse {
	message: string;
	bulkJobId: any | null;
}
export function CreateListingBulkDeleteResponseFromJSON(json: any): CreateListingBulkDeleteResponse {
	return CreateListingBulkDeleteResponseFromJSONTyped(json, false);
}
export function CreateListingBulkDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkDeleteResponse {
	if (json == null) return json;
	return {
		'message': json['message'],
		'bulkJobId': json['bulkJobId'],
	};
}
export function CreateListingBulkDeleteResponseToJSON(value?: CreateListingBulkDeleteResponse | null): any {
	if (value == null) return value;
	return {
		'message': value.message,
		'bulkJobId': value.bulkJobId,
	};
}
