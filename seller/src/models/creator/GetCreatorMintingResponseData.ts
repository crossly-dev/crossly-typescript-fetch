import { GetCreatorMintingResponseDataGettingReady, GetCreatorMintingResponseDataGettingReadyFromJSON, GetCreatorMintingResponseDataGettingReadyToJSON } from './GetCreatorMintingResponseDataGettingReady.ts';
export interface GetCreatorMintingResponseData {
	gettingReady: Array<GetCreatorMintingResponseDataGettingReady>;
	launched: Array<GetCreatorMintingResponseDataGettingReady>;
}
export function GetCreatorMintingResponseDataFromJSON(json: any): GetCreatorMintingResponseData {
	return GetCreatorMintingResponseDataFromJSONTyped(json, false);
}
export function GetCreatorMintingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorMintingResponseData {
	if (json == null) return json;
	return {
		'gettingReady': ((json['gettingReady'] as Array<any>).map(GetCreatorMintingResponseDataGettingReadyFromJSON)),
		'launched': ((json['launched'] as Array<any>).map(GetCreatorMintingResponseDataGettingReadyFromJSON)),
	};
}
export function GetCreatorMintingResponseDataToJSON(value?: GetCreatorMintingResponseData | null): any {
	if (value == null) return value;
	return {
		'gettingReady': ((value.gettingReady as Array<any>).map(GetCreatorMintingResponseDataGettingReadyToJSON)),
		'launched': ((value.launched as Array<any>).map(GetCreatorMintingResponseDataGettingReadyToJSON)),
	};
}
