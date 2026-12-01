import { exists, mapValues } from '../../runtime.ts';
import {
  GetSpatialSpaceResponseDataSpaces,
  GetSpatialSpaceResponseDataSpacesFromJSON,
  GetSpatialSpaceResponseDataSpacesFromJSONTyped,
  GetSpatialSpaceResponseDataSpacesToJSON,
} from './GetSpatialSpaceResponseDataSpaces.ts';
import {
  GetSpatialSpaceResponseDataWarehouseUnits,
  GetSpatialSpaceResponseDataWarehouseUnitsFromJSON,
  GetSpatialSpaceResponseDataWarehouseUnitsFromJSONTyped,
  GetSpatialSpaceResponseDataWarehouseUnitsToJSON,
} from './GetSpatialSpaceResponseDataWarehouseUnits.ts';

export interface GetSpatialSpaceResponseData {
  spaces: Array<GetSpatialSpaceResponseDataSpaces>;
  warehouseUnits: Array<GetSpatialSpaceResponseDataWarehouseUnits>;
}

export function GetSpatialSpaceResponseDataFromJSON(json: any): GetSpatialSpaceResponseData {
  return GetSpatialSpaceResponseDataFromJSONTyped(json, false);
}

export function GetSpatialSpaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSpaceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spaces': ((json['spaces'] as Array<any>).map(GetSpatialSpaceResponseDataSpacesFromJSON)),
    'warehouseUnits': ((json['warehouseUnits'] as Array<any>).map(GetSpatialSpaceResponseDataWarehouseUnitsFromJSON)),
  };
}

export function GetSpatialSpaceResponseDataToJSON(value?: GetSpatialSpaceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spaces': ((value.spaces as Array<any>).map(GetSpatialSpaceResponseDataSpacesToJSON)),
    'warehouseUnits': ((value.warehouseUnits as Array<any>).map(GetSpatialSpaceResponseDataWarehouseUnitsToJSON)),
  };
}

