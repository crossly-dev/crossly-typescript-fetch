export interface CreateListingBulkUpdateResponseRows {
	id: string;
	/**
	 * updated = written and queued for the marketplaces; not_found = not one of the seller's listings;
	 * error = this row's ops were refused (`error` says why), the other rows still saved.
	 */
	status: CreateListingBulkUpdateResponseRowsStatusEnum;
	error?: string | null;
}
export enum CreateListingBulkUpdateResponseRowsStatusEnum {
	Error = 'error',
	NotFound = 'not_found',
	Updated = 'updated'
}
export function CreateListingBulkUpdateResponseRowsFromJSON(json: any): CreateListingBulkUpdateResponseRows {
	return CreateListingBulkUpdateResponseRowsFromJSONTyped(json, false);
}
export function CreateListingBulkUpdateResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdateResponseRows {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateListingBulkUpdateResponseRowsToJSON(value?: CreateListingBulkUpdateResponseRows | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'error': value.error,
	};
}
