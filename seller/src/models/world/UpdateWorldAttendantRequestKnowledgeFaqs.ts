export interface UpdateWorldAttendantRequestKnowledgeFaqs {
	q: string;
	a: string;
}
export function UpdateWorldAttendantRequestKnowledgeFaqsFromJSON(json: any): UpdateWorldAttendantRequestKnowledgeFaqs {
	return UpdateWorldAttendantRequestKnowledgeFaqsFromJSONTyped(json, false);
}
export function UpdateWorldAttendantRequestKnowledgeFaqsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldAttendantRequestKnowledgeFaqs {
	if (json == null) return json;
	return {
		'q': json['q'],
		'a': json['a'],
	};
}
export function UpdateWorldAttendantRequestKnowledgeFaqsToJSON(value?: UpdateWorldAttendantRequestKnowledgeFaqs | null): any {
	if (value == null) return value;
	return {
		'q': value.q,
		'a': value.a,
	};
}
