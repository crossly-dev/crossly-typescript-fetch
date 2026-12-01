import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlacePackageResponseData {
  nodeId: string;
  version: number;
  seq: number;
}

export function CreateWorldExperiencePlacePackageResponseDataFromJSON(json: any): CreateWorldExperiencePlacePackageResponseData {
  return CreateWorldExperiencePlacePackageResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlacePackageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeId': json['nodeId'],
    'version': json['version'],
    'seq': json['seq'],
  };
}

export function CreateWorldExperiencePlacePackageResponseDataToJSON(value?: CreateWorldExperiencePlacePackageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeId': value.nodeId,
    'version': value.version,
    'seq': value.seq,
  };
}

