import { GetAiKeyResponseKeys, GetAiKeyResponseKeysFromJSON, GetAiKeyResponseKeysToJSON } from './GetAiKeyResponseKeys.ts';
export interface GetAiKeyResponse {
	storefrontId?: string | null;
	ownerKind: GetAiKeyResponseOwnerKindEnum;
	keys: Array<GetAiKeyResponseKeys>;
}
export enum GetAiKeyResponseOwnerKindEnum {
	Store = 'store',
	Personal = 'personal'
}
export function GetAiKeyResponseFromJSON(json: any): GetAiKeyResponse {
	return GetAiKeyResponseFromJSONTyped(json, false);
}
export function GetAiKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiKeyResponse {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'ownerKind': json['ownerKind'],
		'keys': ((json['keys'] as Array<any>).map(GetAiKeyResponseKeysFromJSON)),
	};
}
export function GetAiKeyResponseToJSON(value?: GetAiKeyResponse | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'ownerKind': value.ownerKind,
		'keys': ((value.keys as Array<any>).map(GetAiKeyResponseKeysToJSON)),
	};
}
