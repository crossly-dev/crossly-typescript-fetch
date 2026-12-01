import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialPropertyResponseDataDeeds,
  GetSpatialPropertyResponseDataDeedsFromJSON,
  GetSpatialPropertyResponseDataDeedsFromJSONTyped,
  GetSpatialPropertyResponseDataDeedsToJSON,
} from './GetSpatialPropertyResponseDataDeeds.ts';
import {
  GetSpatialPropertyResponseDataTenancies,
  GetSpatialPropertyResponseDataTenanciesFromJSON,
  GetSpatialPropertyResponseDataTenanciesFromJSONTyped,
  GetSpatialPropertyResponseDataTenanciesToJSON,
} from './GetSpatialPropertyResponseDataTenancies.ts';

export interface GetSpatialPropertyResponseData {
  enabled: boolean;
  deeds: Array<GetSpatialPropertyResponseDataDeeds>;
  tenancies: Array<GetSpatialPropertyResponseDataTenancies>;
}

export function GetSpatialPropertyResponseDataFromJSON(json: any): GetSpatialPropertyResponseData {
  return GetSpatialPropertyResponseDataFromJSONTyped(json, false);
}

export function GetSpatialPropertyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPropertyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'deeds': ((json['deeds'] as Array<any>).map(GetSpatialPropertyResponseDataDeedsFromJSON)),
    'tenancies': ((json['tenancies'] as Array<any>).map(GetSpatialPropertyResponseDataTenanciesFromJSON)),
  };
}

export function GetSpatialPropertyResponseDataToJSON(value?: GetSpatialPropertyResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'deeds': ((value.deeds as Array<any>).map(GetSpatialPropertyResponseDataDeedsToJSON)),
    'tenancies': ((value.tenancies as Array<any>).map(GetSpatialPropertyResponseDataTenanciesToJSON)),
  };
}

