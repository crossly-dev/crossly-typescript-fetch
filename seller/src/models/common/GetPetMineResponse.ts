import { GetPetMineResponsePets, GetPetMineResponsePetsFromJSON, GetPetMineResponsePetsToJSON } from './GetPetMineResponsePets.ts';
export interface GetPetMineResponse {
	pets: Array<GetPetMineResponsePets>;
	active?: GetPetMineResponseActiveEnum;
	/** The pet greeting visitors at your shop door, if you have a shop. */
	shopPet?: GetPetMineResponseShopPetEnum;
	hasShop: boolean;
}
export enum GetPetMineResponseActiveEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}/**
*/
export enum GetPetMineResponseShopPetEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}
export function GetPetMineResponseFromJSON(json: any): GetPetMineResponse {
	return GetPetMineResponseFromJSONTyped(json, false);
}
export function GetPetMineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPetMineResponse {
	if (json == null) return json;
	return {
		'pets': ((json['pets'] as Array<any>).map(GetPetMineResponsePetsFromJSON)),
		'active': json['active'] ?? undefined,
		'shopPet': json['shopPet'] ?? undefined,
		'hasShop': json['hasShop'],
	};
}
export function GetPetMineResponseToJSON(value?: GetPetMineResponse | null): any {
	if (value == null) return value;
	return {
		'pets': ((value.pets as Array<any>).map(GetPetMineResponsePetsToJSON)),
		'active': value.active,
		'shopPet': value.shopPet,
		'hasShop': value.hasShop,
	};
}
