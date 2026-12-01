import { ListCreatorItemWearablesItemChecksChecks, ListCreatorItemWearablesItemChecksChecksFromJSON, ListCreatorItemWearablesItemChecksChecksToJSON } from './ListCreatorItemWearablesItemChecksChecks.ts';
export interface ListCreatorItemWearablesItemChecks {
	ok: boolean;
	checks: Array<ListCreatorItemWearablesItemChecksChecks>;
}
export function ListCreatorItemWearablesItemChecksFromJSON(json: any): ListCreatorItemWearablesItemChecks {
	return ListCreatorItemWearablesItemChecksFromJSONTyped(json, false);
}
export function ListCreatorItemWearablesItemChecksFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemWearablesItemChecks {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'checks': ((json['checks'] as Array<any>).map(ListCreatorItemWearablesItemChecksChecksFromJSON)),
	};
}
export function ListCreatorItemWearablesItemChecksToJSON(value?: ListCreatorItemWearablesItemChecks | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'checks': ((value.checks as Array<any>).map(ListCreatorItemWearablesItemChecksChecksToJSON)),
	};
}
