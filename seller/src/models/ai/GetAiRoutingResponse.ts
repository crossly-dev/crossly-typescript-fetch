import { GetAiRoutingResponseGroups, GetAiRoutingResponseGroupsFromJSON, GetAiRoutingResponseGroupsToJSON } from './GetAiRoutingResponseGroups.ts';
import { GetAiRoutingResponseImage, GetAiRoutingResponseImageFromJSON, GetAiRoutingResponseImageToJSON } from './GetAiRoutingResponseImage.ts';
export interface GetAiRoutingResponse {
	groups: Array<GetAiRoutingResponseGroups>;
	image: GetAiRoutingResponseImage;
	/** True when the store has at least one key. */
	configured: boolean;
	storefrontId?: string | null;
	ownerKind: GetAiRoutingResponseOwnerKindEnum;
}
export enum GetAiRoutingResponseOwnerKindEnum {
	Store = 'store',
	Personal = 'personal'
}
export function GetAiRoutingResponseFromJSON(json: any): GetAiRoutingResponse {
	return GetAiRoutingResponseFromJSONTyped(json, false);
}
export function GetAiRoutingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiRoutingResponse {
	if (json == null) return json;
	return {
		'groups': ((json['groups'] as Array<any>).map(GetAiRoutingResponseGroupsFromJSON)),
		'image': GetAiRoutingResponseImageFromJSON(json['image']),
		'configured': json['configured'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'ownerKind': json['ownerKind'],
	};
}
export function GetAiRoutingResponseToJSON(value?: GetAiRoutingResponse | null): any {
	if (value == null) return value;
	return {
		'groups': ((value.groups as Array<any>).map(GetAiRoutingResponseGroupsToJSON)),
		'image': GetAiRoutingResponseImageToJSON(value.image),
		'configured': value.configured,
		'storefrontId': value.storefrontId,
		'ownerKind': value.ownerKind,
	};
}
