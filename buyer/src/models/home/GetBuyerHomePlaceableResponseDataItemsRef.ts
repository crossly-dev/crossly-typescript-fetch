export interface GetBuyerHomePlaceableResponseDataItemsRef {
	kind: GetBuyerHomePlaceableResponseDataItemsRefKindEnum;
	id: string;
}
export enum GetBuyerHomePlaceableResponseDataItemsRefKindEnum {
	Vault = 'vault',
	Token = 'token',
	Inventory = 'inventory',
	Portal = 'portal',
	Purchase = 'purchase',
	Nft = 'nft',
	Portfolio = 'portfolio'
}
export function GetBuyerHomePlaceableResponseDataItemsRefFromJSON(json: any): GetBuyerHomePlaceableResponseDataItemsRef {
	return GetBuyerHomePlaceableResponseDataItemsRefFromJSONTyped(json, false);
}
export function GetBuyerHomePlaceableResponseDataItemsRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePlaceableResponseDataItemsRef {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
	};
}
export function GetBuyerHomePlaceableResponseDataItemsRefToJSON(value?: GetBuyerHomePlaceableResponseDataItemsRef | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
	};
}
