export interface ListEmailEventsItemCandidates {
	platformListingDbId: string;
	title: string;
	accountSlot: number;
}
export function ListEmailEventsItemCandidatesFromJSON(json: any): ListEmailEventsItemCandidates {
	return ListEmailEventsItemCandidatesFromJSONTyped(json, false);
}
export function ListEmailEventsItemCandidatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListEmailEventsItemCandidates {
	if (json == null) return json;
	return {
		'platformListingDbId': json['platformListingDbId'],
		'title': json['title'],
		'accountSlot': json['accountSlot'],
	};
}
export function ListEmailEventsItemCandidatesToJSON(value?: ListEmailEventsItemCandidates | null): any {
	if (value == null) return value;
	return {
		'platformListingDbId': value.platformListingDbId,
		'title': value.title,
		'accountSlot': value.accountSlot,
	};
}
