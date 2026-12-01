export interface CreateInventoryBulkLabelRequest {
	ids: Array<string>;
	addLabels?: Array<string>;
	removeLabels?: Array<string>;
}
export function CreateInventoryBulkLabelRequestFromJSON(json: any): CreateInventoryBulkLabelRequest {
	return CreateInventoryBulkLabelRequestFromJSONTyped(json, false);
}
export function CreateInventoryBulkLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkLabelRequest {
	if (json == null) return json;
	return {
		'ids': json['ids'],
		'addLabels': json['addLabels'] ?? undefined,
		'removeLabels': json['removeLabels'] ?? undefined,
	};
}
export function CreateInventoryBulkLabelRequestToJSON(value?: CreateInventoryBulkLabelRequest | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
		'addLabels': value.addLabels,
		'removeLabels': value.removeLabels,
	};
}
