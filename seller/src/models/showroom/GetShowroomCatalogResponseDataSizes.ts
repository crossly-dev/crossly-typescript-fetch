import { exists, mapValues } from '../../runtime.ts';
export interface GetShowroomCatalogResponseDataSizes {
  value: string;
  width?: number | null;
  depth?: number | null;
}

export function GetShowroomCatalogResponseDataSizesFromJSON(json: any): GetShowroomCatalogResponseDataSizes {
  return GetShowroomCatalogResponseDataSizesFromJSONTyped(json, false);
}

export function GetShowroomCatalogResponseDataSizesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetShowroomCatalogResponseDataSizes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'width': !exists(json, 'width') ? undefined : json['width'],
    'depth': !exists(json, 'depth') ? undefined : json['depth'],
  };
}

export function GetShowroomCatalogResponseDataSizesToJSON(value?: GetShowroomCatalogResponseDataSizes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'width': value.width,
    'depth': value.depth,
  };
}

