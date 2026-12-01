import { UpdateWorldExperienceSplitRequestShares, UpdateWorldExperienceSplitRequestSharesFromJSON, UpdateWorldExperienceSplitRequestSharesToJSON } from './UpdateWorldExperienceSplitRequestShares.ts';
export interface UpdateWorldExperienceSplitRequest {
	shares: Array<UpdateWorldExperienceSplitRequestShares>;
}
export function UpdateWorldExperienceSplitRequestFromJSON(json: any): UpdateWorldExperienceSplitRequest {
	return UpdateWorldExperienceSplitRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceSplitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceSplitRequest {
	if (json == null) return json;
	return {
		'shares': ((json['shares'] as Array<any>).map(UpdateWorldExperienceSplitRequestSharesFromJSON)),
	};
}
export function UpdateWorldExperienceSplitRequestToJSON(value?: UpdateWorldExperienceSplitRequest | null): any {
	if (value == null) return value;
	return {
		'shares': ((value.shares as Array<any>).map(UpdateWorldExperienceSplitRequestSharesToJSON)),
	};
}
