export interface UpdateWorldPetActiveResponseData {
	active?: UpdateWorldPetActiveResponseDataActiveEnum;
}
export enum UpdateWorldPetActiveResponseDataActiveEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}
export function UpdateWorldPetActiveResponseDataFromJSON(json: any): UpdateWorldPetActiveResponseData {
	return UpdateWorldPetActiveResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldPetActiveResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPetActiveResponseData {
	if (json == null) return json;
	return {
		'active': json['active'] ?? undefined,
	};
}
export function UpdateWorldPetActiveResponseDataToJSON(value?: UpdateWorldPetActiveResponseData | null): any {
	if (value == null) return value;
	return {
		'active': value.active,
	};
}
