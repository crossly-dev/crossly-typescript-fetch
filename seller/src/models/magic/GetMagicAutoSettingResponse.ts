export interface GetMagicAutoSettingResponse {
	mode: GetMagicAutoSettingResponseModeEnum;
}
export enum GetMagicAutoSettingResponseModeEnum {
	Off = 'off',
	Auto = 'auto',
	ReviewAll = 'review_all'
}
export function GetMagicAutoSettingResponseFromJSON(json: any): GetMagicAutoSettingResponse {
	return GetMagicAutoSettingResponseFromJSONTyped(json, false);
}
export function GetMagicAutoSettingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMagicAutoSettingResponse {
	if (json == null) return json;
	return {
		'mode': json['mode'],
	};
}
export function GetMagicAutoSettingResponseToJSON(value?: GetMagicAutoSettingResponse | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
	};
}
