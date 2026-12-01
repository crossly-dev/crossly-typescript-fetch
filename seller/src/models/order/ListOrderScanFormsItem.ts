export interface ListOrderScanFormsItem {
	id: string;
	createdAt: Date;
	userId: string;
	status: string;
	carrier: string;
	orderIds: Array<string>;
	warnings: Array<string>;
	shipDate: string;
	shippoManifestId: string;
	documentUrl?: string | null;
}
export function ListOrderScanFormsItemFromJSON(json: any): ListOrderScanFormsItem {
	return ListOrderScanFormsItemFromJSONTyped(json, false);
}
export function ListOrderScanFormsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrderScanFormsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'status': json['status'],
		'carrier': json['carrier'],
		'orderIds': json['orderIds'],
		'warnings': json['warnings'],
		'shipDate': json['shipDate'],
		'shippoManifestId': json['shippoManifestId'],
		'documentUrl': json['documentUrl'] ?? undefined,
	};
}
export function ListOrderScanFormsItemToJSON(value?: ListOrderScanFormsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'status': value.status,
		'carrier': value.carrier,
		'orderIds': value.orderIds,
		'warnings': value.warnings,
		'shipDate': value.shipDate,
		'shippoManifestId': value.shippoManifestId,
		'documentUrl': value.documentUrl,
	};
}
