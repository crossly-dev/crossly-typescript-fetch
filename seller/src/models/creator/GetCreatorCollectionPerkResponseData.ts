import { CreateListingBulkCrosspostResponseRefusedError, CreateListingBulkCrosspostResponseRefusedErrorFromJSON, CreateListingBulkCrosspostResponseRefusedErrorToJSON } from '../listing/CreateListingBulkCrosspostResponseRefusedError.ts';
import { GetCreatorCollectionPerkResponseDataPerksItem, GetCreatorCollectionPerkResponseDataPerksItemFromJSON, GetCreatorCollectionPerkResponseDataPerksItemToJSON } from './GetCreatorCollectionPerkResponseDataPerksItem.ts';
export interface GetCreatorCollectionPerkResponseData {
	collectionId: string;
	launchId?: string | null;
	perks: Array<GetCreatorCollectionPerkResponseDataPerksItem>;
	/** False when there is no launch to keep them on (see `reason`). */
	editable: boolean;
	reason?: string | null;
	/** Stored perks that no longer apply (a deleted loyalty tier), left out of `perks`. */
	notices: Array<CreateListingBulkCrosspostResponseRefusedError>;
}
export function GetCreatorCollectionPerkResponseDataFromJSON(json: any): GetCreatorCollectionPerkResponseData {
	return GetCreatorCollectionPerkResponseDataFromJSONTyped(json, false);
}
export function GetCreatorCollectionPerkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionPerkResponseData {
	if (json == null) return json;
	return {
		'collectionId': json['collectionId'],
		'launchId': json['launchId'] ?? undefined,
		'perks': ((json['perks'] as Array<any>).map(GetCreatorCollectionPerkResponseDataPerksItemFromJSON)),
		'editable': json['editable'],
		'reason': json['reason'] ?? undefined,
		'notices': ((json['notices'] as Array<any>).map(CreateListingBulkCrosspostResponseRefusedErrorFromJSON)),
	};
}
export function GetCreatorCollectionPerkResponseDataToJSON(value?: GetCreatorCollectionPerkResponseData | null): any {
	if (value == null) return value;
	return {
		'collectionId': value.collectionId,
		'launchId': value.launchId,
		'perks': ((value.perks as Array<any>).map(GetCreatorCollectionPerkResponseDataPerksItemToJSON)),
		'editable': value.editable,
		'reason': value.reason,
		'notices': ((value.notices as Array<any>).map(CreateListingBulkCrosspostResponseRefusedErrorToJSON)),
	};
}
