import { GetAiRoutingResponseGroups, GetAiRoutingResponseGroupsFromJSON, GetAiRoutingResponseGroupsToJSON } from './GetAiRoutingResponseGroups.ts';
import { GetAiRoutingResponseImage, GetAiRoutingResponseImageFromJSON, GetAiRoutingResponseImageToJSON } from './GetAiRoutingResponseImage.ts';
export interface UpdateAiRoutingResponseRouting {
	groups: Array<GetAiRoutingResponseGroups>;
	image: GetAiRoutingResponseImage;
	/** True when the store has at least one key. */
	configured: boolean;
}
export function UpdateAiRoutingResponseRoutingFromJSON(json: any): UpdateAiRoutingResponseRouting {
	return UpdateAiRoutingResponseRoutingFromJSONTyped(json, false);
}
export function UpdateAiRoutingResponseRoutingFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiRoutingResponseRouting {
	if (json == null) return json;
	return {
		'groups': ((json['groups'] as Array<any>).map(GetAiRoutingResponseGroupsFromJSON)),
		'image': GetAiRoutingResponseImageFromJSON(json['image']),
		'configured': json['configured'],
	};
}
export function UpdateAiRoutingResponseRoutingToJSON(value?: UpdateAiRoutingResponseRouting | null): any {
	if (value == null) return value;
	return {
		'groups': ((value.groups as Array<any>).map(GetAiRoutingResponseGroupsToJSON)),
		'image': GetAiRoutingResponseImageToJSON(value.image),
		'configured': value.configured,
	};
}
