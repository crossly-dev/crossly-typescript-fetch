export interface CreateStorefrontConsignmentItemResolveResponseData {
	inventoryItemId: string;
	resolution: CreateStorefrontConsignmentItemResolveResponseDataResolutionEnum;
	dueAt?: string | null;
	buyoutShareCents?: number | null;
}
export enum CreateStorefrontConsignmentItemResolveResponseDataResolutionEnum {
	Returned = 'returned',
	Extended = 'extended',
	BoughtOut = 'bought_out',
	Donated = 'donated',
	Reduced = 'reduced'
}
export function CreateStorefrontConsignmentItemResolveResponseDataFromJSON(json: any): CreateStorefrontConsignmentItemResolveResponseData {
	return CreateStorefrontConsignmentItemResolveResponseDataFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentItemResolveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentItemResolveResponseData {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'],
		'resolution': json['resolution'],
		'dueAt': json['dueAt'] ?? undefined,
		'buyoutShareCents': json['buyoutShareCents'] ?? undefined,
	};
}
export function CreateStorefrontConsignmentItemResolveResponseDataToJSON(value?: CreateStorefrontConsignmentItemResolveResponseData | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'resolution': value.resolution,
		'dueAt': value.dueAt,
		'buyoutShareCents': value.buyoutShareCents,
	};
}
