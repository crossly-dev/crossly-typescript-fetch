export interface UpdateWorldPetActiveRequest {
	kind: UpdateWorldPetActiveRequestKindEnum;
}
export enum UpdateWorldPetActiveRequestKindEnum {
	Cat = 'cat',
	Dog = 'dog',
	SlabBot = 'slab_bot'
}
export function UpdateWorldPetActiveRequestFromJSON(json: any): UpdateWorldPetActiveRequest {
	return UpdateWorldPetActiveRequestFromJSONTyped(json, false);
}
export function UpdateWorldPetActiveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldPetActiveRequest {
	if (json == null) return json;
	return {
		'kind': json['kind'],
	};
}
export function UpdateWorldPetActiveRequestToJSON(value?: UpdateWorldPetActiveRequest | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
	};
}
