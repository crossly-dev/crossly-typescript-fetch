import { exists, mapValues } from '../../runtime.ts';
/**
 * Where the organiser walks in to design the hall (the Worlds app's hall builder), and visitors walk in.
 */
export interface GetWorldConventionManageResponseWalkIn {
  app: string;
  web: string;
}

export function GetWorldConventionManageResponseWalkInFromJSON(json: any): GetWorldConventionManageResponseWalkIn {
  return GetWorldConventionManageResponseWalkInFromJSONTyped(json, false);
}

export function GetWorldConventionManageResponseWalkInFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponseWalkIn {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'app': json['app'],
    'web': json['web'],
  };
}

export function GetWorldConventionManageResponseWalkInToJSON(value?: GetWorldConventionManageResponseWalkIn | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'app': value.app,
    'web': value.web,
  };
}

