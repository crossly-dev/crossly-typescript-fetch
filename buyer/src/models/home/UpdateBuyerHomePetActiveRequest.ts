export interface UpdateBuyerHomePetActiveRequest {
	kind: UpdateBuyerHomePetActiveRequestKindEnum;
}
export enum UpdateBuyerHomePetActiveRequestKindEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}
export function UpdateBuyerHomePetActiveRequestFromJSON(json: any): UpdateBuyerHomePetActiveRequest {
	return UpdateBuyerHomePetActiveRequestFromJSONTyped(json, false);
}
export function UpdateBuyerHomePetActiveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomePetActiveRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
	};
}
export function UpdateBuyerHomePetActiveRequestToJSON(value?: UpdateBuyerHomePetActiveRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
	};
}
