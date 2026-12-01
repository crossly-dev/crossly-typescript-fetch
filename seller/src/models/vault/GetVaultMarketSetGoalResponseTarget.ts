export interface GetVaultMarketSetGoalResponseTarget {
	text: string;
	condition?: string | null;
	gradeMode: GetVaultMarketSetGoalResponseTargetGradeModeEnum;
	gradeKey?: string | null;
}
export enum GetVaultMarketSetGoalResponseTargetGradeModeEnum {
	Any = 'any',
	Exact = 'exact',
	Ungraded = 'ungraded'
}
export function GetVaultMarketSetGoalResponseTargetFromJSON(json: any): GetVaultMarketSetGoalResponseTarget {
	return GetVaultMarketSetGoalResponseTargetFromJSONTyped(json, false);
}
export function GetVaultMarketSetGoalResponseTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSetGoalResponseTarget {
	if (json == null) return json;
	return {
		'text': json['text'],
		'condition': json['condition'] ?? undefined,
		'gradeMode': json['gradeMode'],
		'gradeKey': json['gradeKey'] ?? undefined,
	};
}
export function GetVaultMarketSetGoalResponseTargetToJSON(value?: GetVaultMarketSetGoalResponseTarget | null): any {
	if (value == null) return value;
	return {
		'text': value.text,
		'condition': value.condition,
		'gradeMode': value.gradeMode,
		'gradeKey': value.gradeKey,
	};
}
