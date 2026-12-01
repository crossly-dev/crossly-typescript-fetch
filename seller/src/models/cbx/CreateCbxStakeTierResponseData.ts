export interface CreateCbxStakeTierResponseData {
	slug: string;
}
export function CreateCbxStakeTierResponseDataFromJSON(json: any): CreateCbxStakeTierResponseData {
	return CreateCbxStakeTierResponseDataFromJSONTyped(json, false);
}
export function CreateCbxStakeTierResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxStakeTierResponseData {
	if (json == null) return json;
	return {
		'slug': json['slug'],
	};
}
export function CreateCbxStakeTierResponseDataToJSON(value?: CreateCbxStakeTierResponseData | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
	};
}
