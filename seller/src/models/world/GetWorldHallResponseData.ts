import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHallResponseDataExhibition,
  GetWorldHallResponseDataExhibitionFromJSON,
  GetWorldHallResponseDataExhibitionFromJSONTyped,
  GetWorldHallResponseDataExhibitionToJSON,
} from './GetWorldHallResponseDataExhibition.ts';
import {
  GetWorldHallResponseDataExhibits,
  GetWorldHallResponseDataExhibitsFromJSON,
  GetWorldHallResponseDataExhibitsFromJSONTyped,
  GetWorldHallResponseDataExhibitsToJSON,
} from './GetWorldHallResponseDataExhibits.ts';

export interface GetWorldHallResponseData {
  exhibition: GetWorldHallResponseDataExhibition;
  /**
   * In slot order: the first on the centre plinth. Fewer than the slots when the catalogue had fewer.
   */
  exhibits: Array<GetWorldHallResponseDataExhibits>;
}

export function GetWorldHallResponseDataFromJSON(json: any): GetWorldHallResponseData {
  return GetWorldHallResponseDataFromJSONTyped(json, false);
}

export function GetWorldHallResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'exhibition': GetWorldHallResponseDataExhibitionFromJSON(json['exhibition']),
    'exhibits': ((json['exhibits'] as Array<any>).map(GetWorldHallResponseDataExhibitsFromJSON)),
  };
}

export function GetWorldHallResponseDataToJSON(value?: GetWorldHallResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'exhibition': GetWorldHallResponseDataExhibitionToJSON(value.exhibition),
    'exhibits': ((value.exhibits as Array<any>).map(GetWorldHallResponseDataExhibitsToJSON)),
  };
}

