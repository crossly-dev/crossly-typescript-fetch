export interface CreateCreatorItemModelCheckRequest {
	glbBase64: string;
	use?: CreateCreatorItemModelCheckRequestUseEnum;
}
export enum CreateCreatorItemModelCheckRequestUseEnum {
	Wearable = 'wearable',
	Prop = 'prop'
}
export function CreateCreatorItemModelCheckRequestFromJSON(json: any): CreateCreatorItemModelCheckRequest {
	return CreateCreatorItemModelCheckRequestFromJSONTyped(json, false);
}
export function CreateCreatorItemModelCheckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorItemModelCheckRequest {
	if (json == null) return json;
	return {
		'glbBase64': json['glbBase64'],
		'use': json['use'] ?? undefined,
	};
}
export function CreateCreatorItemModelCheckRequestToJSON(value?: CreateCreatorItemModelCheckRequest | null): any {
	if (value == null) return value;
	return {
		'glbBase64': value.glbBase64,
		'use': value.use,
	};
}
