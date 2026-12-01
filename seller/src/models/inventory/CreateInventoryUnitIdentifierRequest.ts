export interface CreateInventoryUnitIdentifierRequest {
	value: string;
	namespace?: CreateInventoryUnitIdentifierRequestNamespaceEnum;
	source?: CreateInventoryUnitIdentifierRequestSourceEnum;
	unitId?: string;
	notes?: string;
}
export enum CreateInventoryUnitIdentifierRequestNamespaceEnum {
	Custom = 'custom',
	Gtin = 'gtin',
	Serial = 'serial',
	Imei = 'imei',
	LicenceKey = 'licence_key'
}/**
*/
export enum CreateInventoryUnitIdentifierRequestSourceEnum {
	Manual = 'manual',
	Import = 'import',
	Dispute = 'dispute',
	Intake = 'intake',
	Packing = 'packing'
}
export function CreateInventoryUnitIdentifierRequestFromJSON(json: any): CreateInventoryUnitIdentifierRequest {
	return CreateInventoryUnitIdentifierRequestFromJSONTyped(json, false);
}
export function CreateInventoryUnitIdentifierRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitIdentifierRequest {
	if (json == null) return json;
	return {
		'value': json['value'],
		'namespace': json['namespace'] ?? undefined,
		'source': json['source'] ?? undefined,
		'unitId': json['unitId'] ?? undefined,
		'notes': json['notes'] ?? undefined,
	};
}
export function CreateInventoryUnitIdentifierRequestToJSON(value?: CreateInventoryUnitIdentifierRequest | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'namespace': value.namespace,
		'source': value.source,
		'unitId': value.unitId,
		'notes': value.notes,
	};
}
