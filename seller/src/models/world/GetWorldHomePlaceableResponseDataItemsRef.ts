export interface GetWorldHomePlaceableResponseDataItemsRef {
	kind: GetWorldHomePlaceableResponseDataItemsRefKindEnum;
	id: string;
}
export enum GetWorldHomePlaceableResponseDataItemsRefKindEnum {
	Vault = 'vault',
	Token = 'token',
	Inventory = 'inventory',
	Portal = 'portal',
	Purchase = 'purchase',
	Nft = 'nft',
	Portfolio = 'portfolio'
}
export function GetWorldHomePlaceableResponseDataItemsRefFromJSON(json: any): GetWorldHomePlaceableResponseDataItemsRef {
	return GetWorldHomePlaceableResponseDataItemsRefFromJSONTyped(json, false);
}
export function GetWorldHomePlaceableResponseDataItemsRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHomePlaceableResponseDataItemsRef {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
	};
}
export function GetWorldHomePlaceableResponseDataItemsRefToJSON(value?: GetWorldHomePlaceableResponseDataItemsRef | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
	};
}
