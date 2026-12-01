import { exists } from '../../runtime.ts';
export interface CreateInboxMessageTriageResponse {
	aiIntent?: string | null;
	aiUrgency?: string | null;
	aiScamScore?: number | null;
	aiSuggestedReply?: string | null;
	aiTriagedAt?: Date | null;
}
export function CreateInboxMessageTriageResponseFromJSON(json: any): CreateInboxMessageTriageResponse {
	return CreateInboxMessageTriageResponseFromJSONTyped(json, false);
}
export function CreateInboxMessageTriageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxMessageTriageResponse {
	if (json == null) return json;
	return {
		'aiIntent': json['aiIntent'] ?? undefined,
		'aiUrgency': json['aiUrgency'] ?? undefined,
		'aiScamScore': json['aiScamScore'] ?? undefined,
		'aiSuggestedReply': json['aiSuggestedReply'] ?? undefined,
		'aiTriagedAt': !exists(json, 'aiTriagedAt') ? undefined : (json['aiTriagedAt'] === null ? null : new Date(json['aiTriagedAt'])),
	};
}
export function CreateInboxMessageTriageResponseToJSON(value?: CreateInboxMessageTriageResponse | null): any {
	if (value == null) return value;
	return {
		'aiIntent': value.aiIntent,
		'aiUrgency': value.aiUrgency,
		'aiScamScore': value.aiScamScore,
		'aiSuggestedReply': value.aiSuggestedReply,
		'aiTriagedAt': value.aiTriagedAt === undefined ? undefined : (value.aiTriagedAt === null ? null : value.aiTriagedAt.toISOString()),
	};
}
