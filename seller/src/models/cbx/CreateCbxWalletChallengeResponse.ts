import { CreateCbxWalletChallengeResponseData, CreateCbxWalletChallengeResponseDataFromJSON, CreateCbxWalletChallengeResponseDataToJSON } from './CreateCbxWalletChallengeResponseData.ts';
export interface CreateCbxWalletChallengeResponse {
	data: CreateCbxWalletChallengeResponseData;
}
export function CreateCbxWalletChallengeResponseFromJSON(json: any): CreateCbxWalletChallengeResponse {
	return CreateCbxWalletChallengeResponseFromJSONTyped(json, false);
}
export function CreateCbxWalletChallengeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxWalletChallengeResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxWalletChallengeResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxWalletChallengeResponseToJSON(value?: CreateCbxWalletChallengeResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxWalletChallengeResponseDataToJSON(value.data),
	};
}
