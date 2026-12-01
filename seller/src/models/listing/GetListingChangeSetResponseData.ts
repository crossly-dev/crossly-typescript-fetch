import { ListListingChangeSetsItem, ListListingChangeSetsItemFromJSON, ListListingChangeSetsItemToJSON } from './ListListingChangeSetsItem.ts';
import { ListListingRevisionsItem, ListListingRevisionsItemFromJSON, ListListingRevisionsItemToJSON } from './ListListingRevisionsItem.ts';
export interface GetListingChangeSetResponseData {
	changeSet: ListListingChangeSetsItem;
	revisions: Array<ListListingRevisionsItem>;
}
export function GetListingChangeSetResponseDataFromJSON(json: any): GetListingChangeSetResponseData {
	return GetListingChangeSetResponseDataFromJSONTyped(json, false);
}
export function GetListingChangeSetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingChangeSetResponseData {
	if (json == null) return json;
	return {
		'changeSet': ListListingChangeSetsItemFromJSON(json['changeSet']),
		'revisions': ((json['revisions'] as Array<any>).map(ListListingRevisionsItemFromJSON)),
	};
}
export function GetListingChangeSetResponseDataToJSON(value?: GetListingChangeSetResponseData | null): any {
	if (value == null) return value;
	return {
		'changeSet': ListListingChangeSetsItemToJSON(value.changeSet),
		'revisions': ((value.revisions as Array<any>).map(ListListingRevisionsItemToJSON)),
	};
}
