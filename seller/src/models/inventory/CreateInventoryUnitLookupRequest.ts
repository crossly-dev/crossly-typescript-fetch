export interface CreateInventoryUnitLookupRequest {
	code?: string;
	value?: string;
	namespace?: CreateInventoryUnitLookupRequestNamespaceEnum;
}
export enum CreateInventoryUnitLookupRequestNamespaceEnum {
	Custom = 'custom',
	Gtin = 'gtin',
	Serial = 'serial',
	Imei = 'imei',
	LicenceKey = 'licence_key'
}
export function CreateInventoryUnitLookupRequestFromJSON(json: any): CreateInventoryUnitLookupRequest {
	return CreateInventoryUnitLookupRequestFromJSONTyped(json, false);
}
export function CreateInventoryUnitLookupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitLookupRequest {
	if (json == null) return json;
	return {
		'code': json['code'] ?? undefined,
		'value': json['value'] ?? undefined,
		'namespace': json['namespace'] ?? undefined,
	};
}
export function CreateInventoryUnitLookupRequestToJSON(value?: CreateInventoryUnitLookupRequest | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'value': value.value,
		'namespace': value.namespace,
	};
}
