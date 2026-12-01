import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxRevenueSweepRequest {
  /**
   * Cap the sweep. Omit to move everything accrued.
   */
  maxBaseUnits?: any | null;
  /**
   * Report what would move without moving it.
   */
  dryRun?: boolean;
}

export function CreateCbxRevenueSweepRequestFromJSON(json: any): CreateCbxRevenueSweepRequest {
  return CreateCbxRevenueSweepRequestFromJSONTyped(json, false);
}

export function CreateCbxRevenueSweepRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRevenueSweepRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxBaseUnits': !exists(json, 'maxBaseUnits') ? undefined : json['maxBaseUnits'],
    'dryRun': !exists(json, 'dryRun') ? undefined : json['dryRun'],
  };
}

export function CreateCbxRevenueSweepRequestToJSON(value?: CreateCbxRevenueSweepRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxBaseUnits': value.maxBaseUnits,
    'dryRun': value.dryRun,
  };
}

