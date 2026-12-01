export interface UpdateWorldExperienceSplitRequestShares {
	userId: string;
	bps: number;
}
export function UpdateWorldExperienceSplitRequestSharesFromJSON(json: any): UpdateWorldExperienceSplitRequestShares {
	return UpdateWorldExperienceSplitRequestSharesFromJSONTyped(json, false);
}
export function UpdateWorldExperienceSplitRequestSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceSplitRequestShares {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'bps': json['bps'],
	};
}
export function UpdateWorldExperienceSplitRequestSharesToJSON(value?: UpdateWorldExperienceSplitRequestShares | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'bps': value.bps,
	};
}
