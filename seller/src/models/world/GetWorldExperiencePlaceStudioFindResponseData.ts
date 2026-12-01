import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperiencePlaceStudioFindResponseDataItems,
  GetWorldExperiencePlaceStudioFindResponseDataItemsFromJSON,
  GetWorldExperiencePlaceStudioFindResponseDataItemsFromJSONTyped,
  GetWorldExperiencePlaceStudioFindResponseDataItemsToJSON,
} from './GetWorldExperiencePlaceStudioFindResponseDataItems.ts';

export interface GetWorldExperiencePlaceStudioFindResponseData {
  seq: number;
  items: Array<GetWorldExperiencePlaceStudioFindResponseDataItems>;
}

export function GetWorldExperiencePlaceStudioFindResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioFindResponseData {
  return GetWorldExperiencePlaceStudioFindResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperiencePlaceStudioFindResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioFindResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seq': json['seq'],
    'items': ((json['items'] as Array<any>).map(GetWorldExperiencePlaceStudioFindResponseDataItemsFromJSON)),
  };
}

export function GetWorldExperiencePlaceStudioFindResponseDataToJSON(value?: GetWorldExperiencePlaceStudioFindResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seq': value.seq,
    'items': ((value.items as Array<any>).map(GetWorldExperiencePlaceStudioFindResponseDataItemsToJSON)),
  };
}

