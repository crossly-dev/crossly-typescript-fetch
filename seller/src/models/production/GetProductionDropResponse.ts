import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductionDropResponseDrops,
  GetProductionDropResponseDropsFromJSON,
  GetProductionDropResponseDropsFromJSONTyped,
  GetProductionDropResponseDropsToJSON,
} from './GetProductionDropResponseDrops.ts';

export interface GetProductionDropResponse {
  drops: Array<GetProductionDropResponseDrops>;
}

export function GetProductionDropResponseFromJSON(json: any): GetProductionDropResponse {
  return GetProductionDropResponseFromJSONTyped(json, false);
}

export function GetProductionDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionDropResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'drops': ((json['drops'] as Array<any>).map(GetProductionDropResponseDropsFromJSON)),
  };
}

export function GetProductionDropResponseToJSON(value?: GetProductionDropResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'drops': ((value.drops as Array<any>).map(GetProductionDropResponseDropsToJSON)),
  };
}

