export interface UpdateLocationRequest {
	parentId?: string | null;
	kind?: UpdateLocationRequestKindEnum;
	code?: string;
	name?: string | null;
	capacity?: number | null;
	sortOrder?: number;
}
export enum UpdateLocationRequestKindEnum {
	Bin = 'bin',
	Warehouse = 'warehouse',
	Zone = 'zone',
	Shelf = 'shelf'
}
export function UpdateLocationRequestFromJSON(json: any): UpdateLocationRequest {
	return UpdateLocationRequestFromJSONTyped(json, false);
}
export function UpdateLocationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLocationRequest {
	if (json == null) return json;
	return {
		'parentId': json['parentId'] ?? undefined,
		'kind': json['kind'] ?? undefined,
		'code': json['code'] ?? undefined,
		'name': json['name'] ?? undefined,
		'capacity': json['capacity'] ?? undefined,
		'sortOrder': json['sortOrder'] ?? undefined,
	};
}
export function UpdateLocationRequestToJSON(value?: UpdateLocationRequest | null): any {
	if (value == null) return value;
	return {
		'parentId': value.parentId,
		'kind': value.kind,
		'code': value.code,
		'name': value.name,
		'capacity': value.capacity,
		'sortOrder': value.sortOrder,
	};
}
