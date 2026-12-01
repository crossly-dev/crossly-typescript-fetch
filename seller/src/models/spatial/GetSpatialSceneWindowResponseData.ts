import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSceneWindowResponseDataChoices,
  GetSpatialSceneWindowResponseDataChoicesFromJSON,
  GetSpatialSceneWindowResponseDataChoicesFromJSONTyped,
  GetSpatialSceneWindowResponseDataChoicesToJSON,
} from './GetSpatialSceneWindowResponseDataChoices.ts';

export interface GetSpatialSceneWindowResponseData {
  picks: Array<string>;
  choices: Array<GetSpatialSceneWindowResponseDataChoices>;
}

export function GetSpatialSceneWindowResponseDataFromJSON(json: any): GetSpatialSceneWindowResponseData {
  return GetSpatialSceneWindowResponseDataFromJSONTyped(json, false);
}

export function GetSpatialSceneWindowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSceneWindowResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'picks': json['picks'],
    'choices': ((json['choices'] as Array<any>).map(GetSpatialSceneWindowResponseDataChoicesFromJSON)),
  };
}

export function GetSpatialSceneWindowResponseDataToJSON(value?: GetSpatialSceneWindowResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'picks': value.picks,
    'choices': ((value.choices as Array<any>).map(GetSpatialSceneWindowResponseDataChoicesToJSON)),
  };
}

