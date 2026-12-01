import { GetWorldExperienceModerationAppealResponseDataTargets, GetWorldExperienceModerationAppealResponseDataTargetsFromJSON, GetWorldExperienceModerationAppealResponseDataTargetsToJSON } from './GetWorldExperienceModerationAppealResponseDataTargets.ts';
import { ListWorldAppealsItem, ListWorldAppealsItemFromJSON, ListWorldAppealsItemToJSON } from './ListWorldAppealsItem.ts';
export interface GetWorldExperienceModerationAppealResponseData {
	targets: Array<GetWorldExperienceModerationAppealResponseDataTargets>;
	appeals: Array<ListWorldAppealsItem>;
}
export function GetWorldExperienceModerationAppealResponseDataFromJSON(json: any): GetWorldExperienceModerationAppealResponseData {
	return GetWorldExperienceModerationAppealResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceModerationAppealResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationAppealResponseData {
	if (json == null) return json;
	return {
		'targets': ((json['targets'] as Array<any>).map(GetWorldExperienceModerationAppealResponseDataTargetsFromJSON)),
		'appeals': ((json['appeals'] as Array<any>).map(ListWorldAppealsItemFromJSON)),
	};
}
export function GetWorldExperienceModerationAppealResponseDataToJSON(value?: GetWorldExperienceModerationAppealResponseData | null): any {
	if (value == null) return value;
	return {
		'targets': ((value.targets as Array<any>).map(GetWorldExperienceModerationAppealResponseDataTargetsToJSON)),
		'appeals': ((value.appeals as Array<any>).map(ListWorldAppealsItemToJSON)),
	};
}
