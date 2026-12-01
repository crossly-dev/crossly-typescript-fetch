export interface ListCbxDisbursementProgressItem {
	ruleId: string;
	name: string;
	poolBaseUnits: string;
	thresholdBaseUnits: string;
	progressBps: number;
	nextEligibleAt?: string | null;
	lastFiredAt?: string | null;
}
export function ListCbxDisbursementProgressItemFromJSON(json: any): ListCbxDisbursementProgressItem {
	return ListCbxDisbursementProgressItemFromJSONTyped(json, false);
}
export function ListCbxDisbursementProgressItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxDisbursementProgressItem {
	if (json == null) return json;
	return {
		'ruleId': json['ruleId'],
		'name': json['name'],
		'poolBaseUnits': json['poolBaseUnits'],
		'thresholdBaseUnits': json['thresholdBaseUnits'],
		'progressBps': json['progressBps'],
		'nextEligibleAt': json['nextEligibleAt'] ?? undefined,
		'lastFiredAt': json['lastFiredAt'] ?? undefined,
	};
}
export function ListCbxDisbursementProgressItemToJSON(value?: ListCbxDisbursementProgressItem | null): any {
	if (value == null) return value;
	return {
		'ruleId': value.ruleId,
		'name': value.name,
		'poolBaseUnits': value.poolBaseUnits,
		'thresholdBaseUnits': value.thresholdBaseUnits,
		'progressBps': value.progressBps,
		'nextEligibleAt': value.nextEligibleAt,
		'lastFiredAt': value.lastFiredAt,
	};
}
