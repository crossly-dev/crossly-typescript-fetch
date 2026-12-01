import { CreateBuyerAgentSessionResponseBrief, CreateBuyerAgentSessionResponseBriefFromJSON, CreateBuyerAgentSessionResponseBriefToJSON } from './CreateBuyerAgentSessionResponseBrief.ts';
export interface CreateBuyerAgentSessionResponse {
	id: string;
	title?: string | null;
	brief: CreateBuyerAgentSessionResponseBrief;
	turnCount: number;
}
export function CreateBuyerAgentSessionResponseFromJSON(json: any): CreateBuyerAgentSessionResponse {
	return CreateBuyerAgentSessionResponseFromJSONTyped(json, false);
}
export function CreateBuyerAgentSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'] ?? undefined,
		'brief': CreateBuyerAgentSessionResponseBriefFromJSON(json['brief']),
		'turnCount': json['turnCount'],
	};
}
export function CreateBuyerAgentSessionResponseToJSON(value?: CreateBuyerAgentSessionResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'brief': CreateBuyerAgentSessionResponseBriefToJSON(value.brief),
		'turnCount': value.turnCount,
	};
}
