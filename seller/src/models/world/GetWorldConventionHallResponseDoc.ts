import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldConventionHallResponseDocObjects,
  GetWorldConventionHallResponseDocObjectsFromJSON,
  GetWorldConventionHallResponseDocObjectsFromJSONTyped,
  GetWorldConventionHallResponseDocObjectsToJSON,
} from './GetWorldConventionHallResponseDocObjects.ts';

export interface GetWorldConventionHallResponseDoc {
  target: string;
  version: string;
  objects: Array<GetWorldConventionHallResponseDocObjects>;
}

export function GetWorldConventionHallResponseDocFromJSON(json: any): GetWorldConventionHallResponseDoc {
  return GetWorldConventionHallResponseDocFromJSONTyped(json, false);
}

export function GetWorldConventionHallResponseDocFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionHallResponseDoc {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'target': json['target'],
    'version': json['version'],
    'objects': ((json['objects'] as Array<any>).map(GetWorldConventionHallResponseDocObjectsFromJSON)),
  };
}

export function GetWorldConventionHallResponseDocToJSON(value?: GetWorldConventionHallResponseDoc | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'target': value.target,
    'version': value.version,
    'objects': ((value.objects as Array<any>).map(GetWorldConventionHallResponseDocObjectsToJSON)),
  };
}

