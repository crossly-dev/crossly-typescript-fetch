export interface GetWorldAttendantResponseDataAttendantKnowledge {
	listings: boolean;
	policies: boolean;
	faqs: Array<{ [key: string]: any; }>;
}
export function GetWorldAttendantResponseDataAttendantKnowledgeFromJSON(json: any): GetWorldAttendantResponseDataAttendantKnowledge {
	return GetWorldAttendantResponseDataAttendantKnowledgeFromJSONTyped(json, false);
}
export function GetWorldAttendantResponseDataAttendantKnowledgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantKnowledge {
	if (json == null) return json;
	return {
		'listings': json['listings'],
		'policies': json['policies'],
		'faqs': json['faqs'],
	};
}
export function GetWorldAttendantResponseDataAttendantKnowledgeToJSON(value?: GetWorldAttendantResponseDataAttendantKnowledge | null): any {
	if (value == null) return value;
	return {
		'listings': value.listings,
		'policies': value.policies,
		'faqs': value.faqs,
	};
}
