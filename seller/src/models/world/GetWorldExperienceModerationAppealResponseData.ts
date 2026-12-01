import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceModerationAppealResponseDataTargets,
  GetWorldExperienceModerationAppealResponseDataTargetsFromJSON,
  GetWorldExperienceModerationAppealResponseDataTargetsFromJSONTyped,
  GetWorldExperienceModerationAppealResponseDataTargetsToJSON,
} from './GetWorldExperienceModerationAppealResponseDataTargets.ts';
import {
  ListWorldAppealsItem,
  ListWorldAppealsItemFromJSON,
  ListWorldAppealsItemFromJSONTyped,
  ListWorldAppealsItemToJSON,
} from './ListWorldAppealsItem.ts';

export interface GetWorldExperienceModerationAppealResponseData {
  targets: Array<GetWorldExperienceModerationAppealResponseDataTargets>;
  appeals: Array<ListWorldAppealsItem>;
}

export function GetWorldExperienceModerationAppealResponseDataFromJSON(json: any): GetWorldExperienceModerationAppealResponseData {
  return GetWorldExperienceModerationAppealResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceModerationAppealResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationAppealResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'targets': ((json['targets'] as Array<any>).map(GetWorldExperienceModerationAppealResponseDataTargetsFromJSON)),
    'appeals': ((json['appeals'] as Array<any>).map(ListWorldAppealsItemFromJSON)),
  };
}

export function GetWorldExperienceModerationAppealResponseDataToJSON(value?: GetWorldExperienceModerationAppealResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'targets': ((value.targets as Array<any>).map(GetWorldExperienceModerationAppealResponseDataTargetsToJSON)),
    'appeals': ((value.appeals as Array<any>).map(ListWorldAppealsItemToJSON)),
  };
}

