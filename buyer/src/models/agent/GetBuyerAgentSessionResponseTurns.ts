export interface GetBuyerAgentSessionResponseTurns {
	role: GetBuyerAgentSessionResponseTurnsRoleEnum;
	content: string;
	action?: { [key: string]: any; } | null;
	createdAt: Date;
	options: Array<any>;
}
export enum GetBuyerAgentSessionResponseTurnsRoleEnum {
	User = 'user',
	Agent = 'agent'
}
export function GetBuyerAgentSessionResponseTurnsFromJSON(json: any): GetBuyerAgentSessionResponseTurns {
	return GetBuyerAgentSessionResponseTurnsFromJSONTyped(json, false);
}
export function GetBuyerAgentSessionResponseTurnsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerAgentSessionResponseTurns {
	if (json == null) return json;
	return {
		'role': json['role'],
		'content': json['content'],
		'action': json['action'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'options': json['options'],
	};
}
export function GetBuyerAgentSessionResponseTurnsToJSON(value?: GetBuyerAgentSessionResponseTurns | null): any {
	if (value == null) return value;
	return {
		'role': value.role,
		'content': value.content,
		'action': value.action,
		'createdAt': (value.createdAt.toISOString()),
		'options': value.options,
	};
}
