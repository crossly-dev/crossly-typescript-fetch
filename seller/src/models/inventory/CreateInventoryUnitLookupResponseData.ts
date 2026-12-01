export interface CreateInventoryUnitLookupResponseData {
	unitId?: string;
	inventoryItemId?: string;
	orderId?: string | null;
	status?: string;
	matchedBy?: CreateInventoryUnitLookupResponseDataMatchedByEnum;
	/** The unit's serial (or IMEI, ...) as recorded, for the packer to read; null when it has none. */
	serial?: string | null;
	/** The unit's live passport code, when it has one. */
	passportCode?: string | null;
	found: boolean;
}
export enum CreateInventoryUnitLookupResponseDataMatchedByEnum {
	Passport = 'passport',
	Serial = 'serial'
}
export function CreateInventoryUnitLookupResponseDataFromJSON(json: any): CreateInventoryUnitLookupResponseData {
	return CreateInventoryUnitLookupResponseDataFromJSONTyped(json, false);
}
export function CreateInventoryUnitLookupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitLookupResponseData {
	if (json == null) return json;
	return {
		'unitId': json['unitId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'status': json['status'] ?? undefined,
		'matchedBy': json['matchedBy'] ?? undefined,
		'serial': json['serial'] ?? undefined,
		'passportCode': json['passportCode'] ?? undefined,
		'found': json['found'],
	};
}
export function CreateInventoryUnitLookupResponseDataToJSON(value?: CreateInventoryUnitLookupResponseData | null): any {
	if (value == null) return value;
	return {
		'unitId': value.unitId,
		'inventoryItemId': value.inventoryItemId,
		'orderId': value.orderId,
		'status': value.status,
		'matchedBy': value.matchedBy,
		'serial': value.serial,
		'passportCode': value.passportCode,
		'found': value.found,
	};
}
