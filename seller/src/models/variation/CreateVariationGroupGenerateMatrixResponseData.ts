import { CreateVariationGroupResponseDataMembers, CreateVariationGroupResponseDataMembersFromJSON, CreateVariationGroupResponseDataMembersToJSON } from './CreateVariationGroupResponseDataMembers.ts';
import { CreateVariationGroupResponseDataRollup, CreateVariationGroupResponseDataRollupFromJSON, CreateVariationGroupResponseDataRollupToJSON } from './CreateVariationGroupResponseDataRollup.ts';
export interface CreateVariationGroupGenerateMatrixResponseData {
	id: string;
	optionListingIds: Array<string>;
	createdListingIds: Array<string>;
	members: Array<CreateVariationGroupResponseDataMembers>;
	rollup: CreateVariationGroupResponseDataRollup;
}
export function CreateVariationGroupGenerateMatrixResponseDataFromJSON(json: any): CreateVariationGroupGenerateMatrixResponseData {
	return CreateVariationGroupGenerateMatrixResponseDataFromJSONTyped(json, false);
}
export function CreateVariationGroupGenerateMatrixResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateMatrixResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'optionListingIds': json['optionListingIds'],
		'createdListingIds': json['createdListingIds'],
		'members': ((json['members'] as Array<any>).map(CreateVariationGroupResponseDataMembersFromJSON)),
		'rollup': CreateVariationGroupResponseDataRollupFromJSON(json['rollup']),
	};
}
export function CreateVariationGroupGenerateMatrixResponseDataToJSON(value?: CreateVariationGroupGenerateMatrixResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'optionListingIds': value.optionListingIds,
		'createdListingIds': value.createdListingIds,
		'members': ((value.members as Array<any>).map(CreateVariationGroupResponseDataMembersToJSON)),
		'rollup': CreateVariationGroupResponseDataRollupToJSON(value.rollup),
	};
}
