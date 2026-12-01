import { exists } from '../../runtime.ts';
import { GetWorldConventionHallResponseContext, GetWorldConventionHallResponseContextFromJSON, GetWorldConventionHallResponseContextToJSON } from './GetWorldConventionHallResponseContext.ts';
import { GetWorldConventionHallResponseDoc, GetWorldConventionHallResponseDocFromJSON, GetWorldConventionHallResponseDocToJSON } from './GetWorldConventionHallResponseDoc.ts';
import { GetWorldConventionHallResponseProblems, GetWorldConventionHallResponseProblemsFromJSON, GetWorldConventionHallResponseProblemsToJSON } from './GetWorldConventionHallResponseProblems.ts';
export interface GetWorldConventionHallResponse {
	doc?: GetWorldConventionHallResponseDoc | null;
	version: number;
	context: GetWorldConventionHallResponseContext;
	problems: Array<GetWorldConventionHallResponseProblems>;
}
export function GetWorldConventionHallResponseFromJSON(json: any): GetWorldConventionHallResponse {
	return GetWorldConventionHallResponseFromJSONTyped(json, false);
}
export function GetWorldConventionHallResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionHallResponse {
	if (json == null) return json;
	return {
		'doc': !exists(json, 'doc') ? undefined : GetWorldConventionHallResponseDocFromJSON(json['doc']),
		'version': json['version'],
		'context': GetWorldConventionHallResponseContextFromJSON(json['context']),
		'problems': ((json['problems'] as Array<any>).map(GetWorldConventionHallResponseProblemsFromJSON)),
	};
}
export function GetWorldConventionHallResponseToJSON(value?: GetWorldConventionHallResponse | null): any {
	if (value == null) return value;
	return {
		'doc': GetWorldConventionHallResponseDocToJSON(value.doc),
		'version': value.version,
		'context': GetWorldConventionHallResponseContextToJSON(value.context),
		'problems': ((value.problems as Array<any>).map(GetWorldConventionHallResponseProblemsToJSON)),
	};
}
