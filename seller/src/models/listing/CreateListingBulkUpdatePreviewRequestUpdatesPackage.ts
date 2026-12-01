/** Package weight (lb + oz) and box (inches). Omitted keys are left alone; null clears. */
export interface CreateListingBulkUpdatePreviewRequestUpdatesPackage {
	weightLb?: number | null;
	weightOz?: number | null;
	lengthIn?: number | null;
	widthIn?: number | null;
	heightIn?: number | null;
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPackageFromJSON(json: any): CreateListingBulkUpdatePreviewRequestUpdatesPackage {
	return CreateListingBulkUpdatePreviewRequestUpdatesPackageFromJSONTyped(json, false);
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPackageFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewRequestUpdatesPackage {
	if (json == null) return json;
	return {
		'weightLb': json['weightLb'] ?? undefined,
		'weightOz': json['weightOz'] ?? undefined,
		'lengthIn': json['lengthIn'] ?? undefined,
		'widthIn': json['widthIn'] ?? undefined,
		'heightIn': json['heightIn'] ?? undefined,
	};
}
export function CreateListingBulkUpdatePreviewRequestUpdatesPackageToJSON(value?: CreateListingBulkUpdatePreviewRequestUpdatesPackage | null): any {
	if (value == null) return value;
	return {
		'weightLb': value.weightLb,
		'weightOz': value.weightOz,
		'lengthIn': value.lengthIn,
		'widthIn': value.widthIn,
		'heightIn': value.heightIn,
	};
}
