export interface UpdateBuyerHomePetActiveResponseData {
	active?: UpdateBuyerHomePetActiveResponseDataActiveEnum;
}
export enum UpdateBuyerHomePetActiveResponseDataActiveEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}
export function UpdateBuyerHomePetActiveResponseDataFromJSON(json: any): UpdateBuyerHomePetActiveResponseData {
	return UpdateBuyerHomePetActiveResponseDataFromJSONTyped(json, false);
}
export function UpdateBuyerHomePetActiveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomePetActiveResponseData {
	if (json == null) return json;
	return {
		'active': json['active'] ?? undefined,
	};
}
export function UpdateBuyerHomePetActiveResponseDataToJSON(value?: UpdateBuyerHomePetActiveResponseData | null): any {
	if (value == null) return value;
	return {
		'active': value.active,
	};
}
