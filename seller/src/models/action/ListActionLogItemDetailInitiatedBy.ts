export interface ListActionLogItemDetailInitiatedBy {
	kind: ListActionLogItemDetailInitiatedByKindEnum;
	/** person: user id; rule: automation rule id; sale: sale id; bulk: bulk job id; app: OAuth app id. */
	id?: string | null;
	/** Display name: the person's name, the rule's name ("Weekly drop"), the app's name. */
	name?: string | null;
}
export enum ListActionLogItemDetailInitiatedByKindEnum {
	App = 'app',
	Person = 'person',
	Rule = 'rule',
	Sale = 'sale',
	Bulk = 'bulk',
	Schedule = 'schedule',
	System = 'system'
}
export function ListActionLogItemDetailInitiatedByFromJSON(json: any): ListActionLogItemDetailInitiatedBy {
	return ListActionLogItemDetailInitiatedByFromJSONTyped(json, false);
}
export function ListActionLogItemDetailInitiatedByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemDetailInitiatedBy {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'] ?? undefined,
		'name': json['name'] ?? undefined,
	};
}
export function ListActionLogItemDetailInitiatedByToJSON(value?: ListActionLogItemDetailInitiatedBy | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
		'name': value.name,
	};
}
