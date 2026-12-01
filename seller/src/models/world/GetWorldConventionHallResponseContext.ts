import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldConventionHallResponseContextTiers,
  GetWorldConventionHallResponseContextTiersFromJSON,
  GetWorldConventionHallResponseContextTiersFromJSONTyped,
  GetWorldConventionHallResponseContextTiersToJSON,
} from './GetWorldConventionHallResponseContextTiers.ts';

export interface GetWorldConventionHallResponseContext {
  widthM: number;
  depthM: number;
  tiers: Array<GetWorldConventionHallResponseContextTiers>;
}

export function GetWorldConventionHallResponseContextFromJSON(json: any): GetWorldConventionHallResponseContext {
  return GetWorldConventionHallResponseContextFromJSONTyped(json, false);
}

export function GetWorldConventionHallResponseContextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionHallResponseContext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'widthM': json['widthM'],
    'depthM': json['depthM'],
    'tiers': ((json['tiers'] as Array<any>).map(GetWorldConventionHallResponseContextTiersFromJSON)),
  };
}

export function GetWorldConventionHallResponseContextToJSON(value?: GetWorldConventionHallResponseContext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'widthM': value.widthM,
    'depthM': value.depthM,
    'tiers': ((value.tiers as Array<any>).map(GetWorldConventionHallResponseContextTiersToJSON)),
  };
}

