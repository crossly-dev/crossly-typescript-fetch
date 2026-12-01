import { GetBuyerHomePetResponseDataPets, GetBuyerHomePetResponseDataPetsFromJSON, GetBuyerHomePetResponseDataPetsToJSON } from './GetBuyerHomePetResponseDataPets.ts';
export interface GetBuyerHomePetResponseData {
	pets: Array<GetBuyerHomePetResponseDataPets>;
	active?: GetBuyerHomePetResponseDataActiveEnum;
}
export enum GetBuyerHomePetResponseDataActiveEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}
export function GetBuyerHomePetResponseDataFromJSON(json: any): GetBuyerHomePetResponseData {
	return GetBuyerHomePetResponseDataFromJSONTyped(json, false);
}
export function GetBuyerHomePetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePetResponseData {
	if (json == null) return json;
	return {
		'pets': ((json['pets'] as Array<any>).map(GetBuyerHomePetResponseDataPetsFromJSON)),
		'active': json['active'] ?? undefined,
	};
}
export function GetBuyerHomePetResponseDataToJSON(value?: GetBuyerHomePetResponseData | null): any {
	if (value == null) return value;
	return {
		'pets': ((value.pets as Array<any>).map(GetBuyerHomePetResponseDataPetsToJSON)),
		'active': value.active,
	};
}
