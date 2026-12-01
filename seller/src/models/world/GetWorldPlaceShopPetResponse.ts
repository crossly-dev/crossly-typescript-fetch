export interface GetWorldPlaceShopPetResponse {
	data?: GetWorldPlaceShopPetResponseDataEnum;
}
export enum GetWorldPlaceShopPetResponseDataEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}
export function GetWorldPlaceShopPetResponseFromJSON(json: any): GetWorldPlaceShopPetResponse {
	return GetWorldPlaceShopPetResponseFromJSONTyped(json, false);
}
export function GetWorldPlaceShopPetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceShopPetResponse {
	if (json == null) return json;
	return {
		'data': json['data'] ?? undefined,
	};
}
export function GetWorldPlaceShopPetResponseToJSON(value?: GetWorldPlaceShopPetResponse | null): any {
	if (value == null) return value;
	return {
		'data': value.data,
	};
}
