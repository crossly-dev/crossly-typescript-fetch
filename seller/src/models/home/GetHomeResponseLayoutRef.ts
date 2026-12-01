export interface GetHomeResponseLayoutRef {
	kind: GetHomeResponseLayoutRefKindEnum;
	id: string;
}
export enum GetHomeResponseLayoutRefKindEnum {
	Vault = 'vault',
	Token = 'token',
	Inventory = 'inventory',
	Portal = 'portal',
	Purchase = 'purchase',
	Nft = 'nft',
	Portfolio = 'portfolio'
}
export function GetHomeResponseLayoutRefFromJSON(json: any): GetHomeResponseLayoutRef {
	return GetHomeResponseLayoutRefFromJSONTyped(json, false);
}
export function GetHomeResponseLayoutRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseLayoutRef {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
	};
}
export function GetHomeResponseLayoutRefToJSON(value?: GetHomeResponseLayoutRef | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
	};
}
