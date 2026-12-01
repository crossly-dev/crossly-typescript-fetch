import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperiencePlacePackageUpdateResponseData {
  nodeId: string;
  from: number;
  to: number;
  removed: number;
  added: number;
  changedProps: Array<string>;
  seq: number;
}

export function CreateWorldExperiencePlacePackageUpdateResponseDataFromJSON(json: any): CreateWorldExperiencePlacePackageUpdateResponseData {
  return CreateWorldExperiencePlacePackageUpdateResponseDataFromJSONTyped(json, false);
}

export function CreateWorldExperiencePlacePackageUpdateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageUpdateResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'nodeId': json['nodeId'],
    'from': json['from'],
    'to': json['to'],
    'removed': json['removed'],
    'added': json['added'],
    'changedProps': json['changedProps'],
    'seq': json['seq'],
  };
}

export function CreateWorldExperiencePlacePackageUpdateResponseDataToJSON(value?: CreateWorldExperiencePlacePackageUpdateResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'nodeId': value.nodeId,
    'from': value.from,
    'to': value.to,
    'removed': value.removed,
    'added': value.added,
    'changedProps': value.changedProps,
    'seq': value.seq,
  };
}

