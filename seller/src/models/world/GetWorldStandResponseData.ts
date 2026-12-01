import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldStandResponseDataStands,
  GetWorldStandResponseDataStandsFromJSON,
  GetWorldStandResponseDataStandsFromJSONTyped,
  GetWorldStandResponseDataStandsToJSON,
} from './GetWorldStandResponseDataStands.ts';

export interface GetWorldStandResponseData {
  /**
   * The place as the drop config stores it (null = the shop).
   */
  placeSlug?: string | null;
  /**
   * The showroom whose fixtures are the stands; null when the plot has no showroom on it yet.
   */
  showroomId?: string | null;
  stands: Array<GetWorldStandResponseDataStands>;
}

export function GetWorldStandResponseDataFromJSON(json: any): GetWorldStandResponseData {
  return GetWorldStandResponseDataFromJSONTyped(json, false);
}

export function GetWorldStandResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStandResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'placeSlug': !exists(json, 'placeSlug') ? undefined : json['placeSlug'],
    'showroomId': !exists(json, 'showroomId') ? undefined : json['showroomId'],
    'stands': ((json['stands'] as Array<any>).map(GetWorldStandResponseDataStandsFromJSON)),
  };
}

export function GetWorldStandResponseDataToJSON(value?: GetWorldStandResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'placeSlug': value.placeSlug,
    'showroomId': value.showroomId,
    'stands': ((value.stands as Array<any>).map(GetWorldStandResponseDataStandsToJSON)),
  };
}

