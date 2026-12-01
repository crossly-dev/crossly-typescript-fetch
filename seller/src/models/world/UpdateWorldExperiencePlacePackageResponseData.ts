import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperiencePlacePackageResponseData {
  nodeId: string;
  autoUpdate: boolean;
}

export function UpdateWorldExperiencePlacePackageResponseDataFromJSON(json: any): UpdateWorldExperiencePlacePackageResponseData {
  return UpdateWorldExperiencePlacePackageResponseDataFromJSONTyped(json, false);
}

export function UpdateWorldExperiencePlacePackageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlacePackageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeId': json['nodeId'],
    'autoUpdate': json['autoUpdate'],
  };
}

export function UpdateWorldExperiencePlacePackageResponseDataToJSON(value?: UpdateWorldExperiencePlacePackageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeId': value.nodeId,
    'autoUpdate': value.autoUpdate,
  };
}

