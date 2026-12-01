export interface ListCbxSubjectGrantsItem {
	id: string;
	kind: string;
	baseUnits: string;
	remainingBaseUnits: string;
	expiresAt?: string | null;
	createdAt: string;
}
export function ListCbxSubjectGrantsItemFromJSON(json: any): ListCbxSubjectGrantsItem {
	return ListCbxSubjectGrantsItemFromJSONTyped(json, false);
}
export function ListCbxSubjectGrantsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxSubjectGrantsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'baseUnits': json['baseUnits'],
		'remainingBaseUnits': json['remainingBaseUnits'],
		'expiresAt': json['expiresAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListCbxSubjectGrantsItemToJSON(value?: ListCbxSubjectGrantsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'baseUnits': value.baseUnits,
		'remainingBaseUnits': value.remainingBaseUnits,
		'expiresAt': value.expiresAt,
		'createdAt': value.createdAt,
	};
}
