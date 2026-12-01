import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkCrosspostResponseRefusedError,
  CreateListingBulkCrosspostResponseRefusedErrorFromJSON,
  CreateListingBulkCrosspostResponseRefusedErrorFromJSONTyped,
  CreateListingBulkCrosspostResponseRefusedErrorToJSON,
} from '../listing/CreateListingBulkCrosspostResponseRefusedError.ts';
import {
  GetCreatorCollectionPerkResponseDataPerksItem,
  GetCreatorCollectionPerkResponseDataPerksItemFromJSON,
  GetCreatorCollectionPerkResponseDataPerksItemFromJSONTyped,
  GetCreatorCollectionPerkResponseDataPerksItemToJSON,
} from './GetCreatorCollectionPerkResponseDataPerksItem.ts';

export interface GetCreatorCollectionPerkResponseData {
  collectionId: string;
  launchId?: string | null;
  perks: Array<GetCreatorCollectionPerkResponseDataPerksItem>;
  /**
   * False when there is no launch to keep them on (see `reason`).
   */
  editable: boolean;
  reason?: string | null;
  /**
   * Stored perks that no longer apply (a deleted loyalty tier), left out of `perks`.
   */
  notices: Array<CreateListingBulkCrosspostResponseRefusedError>;
}

export function GetCreatorCollectionPerkResponseDataFromJSON(json: any): GetCreatorCollectionPerkResponseData {
  return GetCreatorCollectionPerkResponseDataFromJSONTyped(json, false);
}

export function GetCreatorCollectionPerkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionPerkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'collectionId': json['collectionId'],
    'launchId': !exists(json, 'launchId') ? undefined : json['launchId'],
    'perks': ((json['perks'] as Array<any>).map(GetCreatorCollectionPerkResponseDataPerksItemFromJSON)),
    'editable': json['editable'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'notices': ((json['notices'] as Array<any>).map(CreateListingBulkCrosspostResponseRefusedErrorFromJSON)),
  };
}

export function GetCreatorCollectionPerkResponseDataToJSON(value?: GetCreatorCollectionPerkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'collectionId': value.collectionId,
    'launchId': value.launchId,
    'perks': ((value.perks as Array<any>).map(GetCreatorCollectionPerkResponseDataPerksItemToJSON)),
    'editable': value.editable,
    'reason': value.reason,
    'notices': ((value.notices as Array<any>).map(CreateListingBulkCrosspostResponseRefusedErrorToJSON)),
  };
}

