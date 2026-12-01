export interface GetCosmDesignerCopyStateResponseData {
	state: GetCosmDesignerCopyStateResponseDataStateEnum;
}
export enum GetCosmDesignerCopyStateResponseDataStateEnum {
	Held = 'held',
	Minting = 'minting',
	Materialised = 'materialised'
}
export function GetCosmDesignerCopyStateResponseDataFromJSON(json: any): GetCosmDesignerCopyStateResponseData {
	return GetCosmDesignerCopyStateResponseDataFromJSONTyped(json, false);
}
export function GetCosmDesignerCopyStateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmDesignerCopyStateResponseData {
	if (json == null) return json;
	return {
		'state': json['state'],
	};
}
export function GetCosmDesignerCopyStateResponseDataToJSON(value?: GetCosmDesignerCopyStateResponseData | null): any {
	if (value == null) return value;
	return {
		'state': value.state,
	};
}
