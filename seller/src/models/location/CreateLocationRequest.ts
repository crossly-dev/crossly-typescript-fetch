export interface CreateLocationRequest {
	code: string;
	/** The location it sits in; omitted or null = a root. */
	parentId?: string | null;
	kind?: CreateLocationRequestKindEnum;
	name?: string | null;
	capacity?: number | null;
	/** Omitted = after its last sibling. */
	sortOrder?: number;
}
export enum CreateLocationRequestKindEnum {
	Bin = 'bin',
	Warehouse = 'warehouse',
	Zone = 'zone',
	Shelf = 'shelf'
}
export function CreateLocationRequestFromJSON(json: any): CreateLocationRequest {
	return CreateLocationRequestFromJSONTyped(json, false);
}
export function CreateLocationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLocationRequest {
	if (json == null) return json;
	return {
		'code': json['code'],
		'parentId': json['parentId'] ?? undefined,
		'kind': json['kind'] ?? undefined,
		'name': json['name'] ?? undefined,
		'capacity': json['capacity'] ?? undefined,
		'sortOrder': json['sortOrder'] ?? undefined,
	};
}
export function CreateLocationRequestToJSON(value?: CreateLocationRequest | null): any {
	if (value == null) return value;
	return {
		'code': value.code,
		'parentId': value.parentId,
		'kind': value.kind,
		'name': value.name,
		'capacity': value.capacity,
		'sortOrder': value.sortOrder,
	};
}
