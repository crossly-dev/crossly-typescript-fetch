export interface GetPolicyPresetResponseHistory {
	id: string;
	action: GetPolicyPresetResponseHistoryActionEnum;
	revision: number;
	name: string;
	policy: { [key: string]: any; };
	summary?: string | null;
	actorUserId?: string | null;
	at: string;
}
export enum GetPolicyPresetResponseHistoryActionEnum {
	Default = 'default',
	Imported = 'imported',
	Created = 'created',
	Updated = 'updated',
	Renamed = 'renamed',
	Applications = 'applications',
	Duplicated = 'duplicated'
}
export function GetPolicyPresetResponseHistoryFromJSON(json: any): GetPolicyPresetResponseHistory {
	return GetPolicyPresetResponseHistoryFromJSONTyped(json, false);
}
export function GetPolicyPresetResponseHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyPresetResponseHistory {
	if (json == null) return json;
	return {
		'id': json['id'],
		'action': json['action'],
		'revision': json['revision'],
		'name': json['name'],
		'policy': json['policy'],
		'summary': json['summary'] ?? undefined,
		'actorUserId': json['actorUserId'] ?? undefined,
		'at': json['at'],
	};
}
export function GetPolicyPresetResponseHistoryToJSON(value?: GetPolicyPresetResponseHistory | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'action': value.action,
		'revision': value.revision,
		'name': value.name,
		'policy': value.policy,
		'summary': value.summary,
		'actorUserId': value.actorUserId,
		'at': value.at,
	};
}
