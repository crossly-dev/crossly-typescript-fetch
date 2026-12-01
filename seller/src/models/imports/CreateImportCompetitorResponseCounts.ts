export interface CreateImportCompetitorResponseCounts {
	problem: number;
	willCreate: number;
	willMerge: number;
	alreadyIn: number;
	overLimit: number;
}
export function CreateImportCompetitorResponseCountsFromJSON(json: any): CreateImportCompetitorResponseCounts {
	return CreateImportCompetitorResponseCountsFromJSONTyped(json, false);
}
export function CreateImportCompetitorResponseCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportCompetitorResponseCounts {
	if (json == null) return json;
	return {
		'problem': json['problem'],
		'willCreate': json['will_create'],
		'willMerge': json['will_merge'],
		'alreadyIn': json['already_in'],
		'overLimit': json['over_limit'],
	};
}
export function CreateImportCompetitorResponseCountsToJSON(value?: CreateImportCompetitorResponseCounts | null): any {
	if (value == null) return value;
	return {
		'problem': value.problem,
		'will_create': value.willCreate,
		'will_merge': value.willMerge,
		'already_in': value.alreadyIn,
		'over_limit': value.overLimit,
	};
}
