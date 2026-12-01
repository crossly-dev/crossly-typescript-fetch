import { GetCreatorMintingResponseData, GetCreatorMintingResponseDataFromJSON, GetCreatorMintingResponseDataToJSON } from './GetCreatorMintingResponseData.ts';
export interface GetCreatorMintingResponse {
	data: GetCreatorMintingResponseData;
}
export function GetCreatorMintingResponseFromJSON(json: any): GetCreatorMintingResponse {
	return GetCreatorMintingResponseFromJSONTyped(json, false);
}
export function GetCreatorMintingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorMintingResponse {
	if (json == null) return json;
	return {
		'data': GetCreatorMintingResponseDataFromJSON(json['data']),
	};
}
export function GetCreatorMintingResponseToJSON(value?: GetCreatorMintingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCreatorMintingResponseDataToJSON(value.data),
	};
}
