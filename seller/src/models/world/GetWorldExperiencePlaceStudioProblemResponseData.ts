import { exists } from '../../runtime.ts';
import { CreateWorldExperiencePlaceCheckResponseDataBudgets, CreateWorldExperiencePlaceCheckResponseDataBudgetsFromJSON, CreateWorldExperiencePlaceCheckResponseDataBudgetsToJSON } from './CreateWorldExperiencePlaceCheckResponseDataBudgets.ts';
import { CreateWorldExperiencePlaceCheckResponseDataProblems, CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSON, CreateWorldExperiencePlaceCheckResponseDataProblemsToJSON } from './CreateWorldExperiencePlaceCheckResponseDataProblems.ts';
export interface GetWorldExperiencePlaceStudioProblemResponseData {
	seq: number;
	blocking: number;
	warnings: number;
	problems: Array<CreateWorldExperiencePlaceCheckResponseDataProblems>;
	budgets?: CreateWorldExperiencePlaceCheckResponseDataBudgets | null;
	sells: boolean;
	publishable: boolean;
}
export function GetWorldExperiencePlaceStudioProblemResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioProblemResponseData {
	return GetWorldExperiencePlaceStudioProblemResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioProblemResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioProblemResponseData {
	if (json == null) return json;
	return {
		'seq': json['seq'],
		'blocking': json['blocking'],
		'warnings': json['warnings'],
		'problems': ((json['problems'] as Array<any>).map(CreateWorldExperiencePlaceCheckResponseDataProblemsFromJSON)),
		'budgets': !exists(json, 'budgets') ? undefined : CreateWorldExperiencePlaceCheckResponseDataBudgetsFromJSON(json['budgets']),
		'sells': json['sells'],
		'publishable': json['publishable'],
	};
}
export function GetWorldExperiencePlaceStudioProblemResponseDataToJSON(value?: GetWorldExperiencePlaceStudioProblemResponseData | null): any {
	if (value == null) return value;
	return {
		'seq': value.seq,
		'blocking': value.blocking,
		'warnings': value.warnings,
		'problems': ((value.problems as Array<any>).map(CreateWorldExperiencePlaceCheckResponseDataProblemsToJSON)),
		'budgets': CreateWorldExperiencePlaceCheckResponseDataBudgetsToJSON(value.budgets),
		'sells': value.sells,
		'publishable': value.publishable,
	};
}
