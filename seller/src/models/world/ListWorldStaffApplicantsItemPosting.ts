export interface ListWorldStaffApplicantsItemPosting {
	id: string;
	title: string;
	place: string;
}
export function ListWorldStaffApplicantsItemPostingFromJSON(json: any): ListWorldStaffApplicantsItemPosting {
	return ListWorldStaffApplicantsItemPostingFromJSONTyped(json, false);
}
export function ListWorldStaffApplicantsItemPostingFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffApplicantsItemPosting {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'place': json['place'],
	};
}
export function ListWorldStaffApplicantsItemPostingToJSON(value?: ListWorldStaffApplicantsItemPosting | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'place': value.place,
	};
}
