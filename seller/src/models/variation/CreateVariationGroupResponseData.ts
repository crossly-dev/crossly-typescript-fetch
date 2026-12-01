import { CreateVariationGroupResponseDataMembers, CreateVariationGroupResponseDataMembersFromJSON, CreateVariationGroupResponseDataMembersToJSON } from './CreateVariationGroupResponseDataMembers.ts';
import { CreateVariationGroupResponseDataRollup, CreateVariationGroupResponseDataRollupFromJSON, CreateVariationGroupResponseDataRollupToJSON } from './CreateVariationGroupResponseDataRollup.ts';
export interface CreateVariationGroupResponseData {
	id: string;
	members: Array<CreateVariationGroupResponseDataMembers>;
	rollup: CreateVariationGroupResponseDataRollup;
}
export function CreateVariationGroupResponseDataFromJSON(json: any): CreateVariationGroupResponseData {
	return CreateVariationGroupResponseDataFromJSONTyped(json, false);
}
export function CreateVariationGroupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'members': ((json['members'] as Array<any>).map(CreateVariationGroupResponseDataMembersFromJSON)),
		'rollup': CreateVariationGroupResponseDataRollupFromJSON(json['rollup']),
	};
}
export function CreateVariationGroupResponseDataToJSON(value?: CreateVariationGroupResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'members': ((value.members as Array<any>).map(CreateVariationGroupResponseDataMembersToJSON)),
		'rollup': CreateVariationGroupResponseDataRollupToJSON(value.rollup),
	};
}
