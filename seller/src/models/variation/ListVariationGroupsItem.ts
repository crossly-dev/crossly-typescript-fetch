import { CreateVariationGroupResponseDataMembers, CreateVariationGroupResponseDataMembersFromJSON, CreateVariationGroupResponseDataMembersToJSON } from './CreateVariationGroupResponseDataMembers.ts';
import { CreateVariationGroupResponseDataRollup, CreateVariationGroupResponseDataRollupFromJSON, CreateVariationGroupResponseDataRollupToJSON } from './CreateVariationGroupResponseDataRollup.ts';
export interface ListVariationGroupsItem {
	members: Array<CreateVariationGroupResponseDataMembers>;
	rollup: CreateVariationGroupResponseDataRollup;
	id: string;
	title?: string | null;
	kind?: ListVariationGroupsItemKindEnum;
}
export enum ListVariationGroupsItemKindEnum {
	Bundle = 'bundle',
	Variation = 'variation',
	Group = 'group'
}
export function ListVariationGroupsItemFromJSON(json: any): ListVariationGroupsItem {
	return ListVariationGroupsItemFromJSONTyped(json, false);
}
export function ListVariationGroupsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVariationGroupsItem {
	if (json == null) return json;
	return {
		'members': ((json['members'] as Array<any>).map(CreateVariationGroupResponseDataMembersFromJSON)),
		'rollup': CreateVariationGroupResponseDataRollupFromJSON(json['rollup']),
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'kind': json['kind'] ?? undefined,
	};
}
export function ListVariationGroupsItemToJSON(value?: ListVariationGroupsItem | null): any {
	if (value == null) return value;
	return {
		'members': ((value.members as Array<any>).map(CreateVariationGroupResponseDataMembersToJSON)),
		'rollup': CreateVariationGroupResponseDataRollupToJSON(value.rollup),
		'id': value.id,
		'title': value.title,
		'kind': value.kind,
	};
}
