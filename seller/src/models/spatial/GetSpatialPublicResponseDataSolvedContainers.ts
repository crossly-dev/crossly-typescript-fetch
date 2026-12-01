import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPublicResponseDataSolvedContainers {
  key: string;
  index: number;
  label: string;
  /**
   * Group path this container primarily holds, for signage on the object.
   */
  groupPath: Array<string>;
  capacity: number;
  used: number;
}

export function GetSpatialPublicResponseDataSolvedContainersFromJSON(json: any): GetSpatialPublicResponseDataSolvedContainers {
  return GetSpatialPublicResponseDataSolvedContainersFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataSolvedContainersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataSolvedContainers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'index': json['index'],
    'label': json['label'],
    'groupPath': json['groupPath'],
    'capacity': json['capacity'],
    'used': json['used'],
  };
}

export function GetSpatialPublicResponseDataSolvedContainersToJSON(value?: GetSpatialPublicResponseDataSolvedContainers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'index': value.index,
    'label': value.label,
    'groupPath': value.groupPath,
    'capacity': value.capacity,
    'used': value.used,
  };
}

