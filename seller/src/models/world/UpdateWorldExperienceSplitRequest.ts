import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceSplitRequestShares,
  UpdateWorldExperienceSplitRequestSharesFromJSON,
  UpdateWorldExperienceSplitRequestSharesFromJSONTyped,
  UpdateWorldExperienceSplitRequestSharesToJSON,
} from './UpdateWorldExperienceSplitRequestShares.ts';

export interface UpdateWorldExperienceSplitRequest {
  shares: Array<UpdateWorldExperienceSplitRequestShares>;
}

export function UpdateWorldExperienceSplitRequestFromJSON(json: any): UpdateWorldExperienceSplitRequest {
  return UpdateWorldExperienceSplitRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceSplitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceSplitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shares': ((json['shares'] as Array<any>).map(UpdateWorldExperienceSplitRequestSharesFromJSON)),
  };
}

export function UpdateWorldExperienceSplitRequestToJSON(value?: UpdateWorldExperienceSplitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shares': ((value.shares as Array<any>).map(UpdateWorldExperienceSplitRequestSharesToJSON)),
  };
}

