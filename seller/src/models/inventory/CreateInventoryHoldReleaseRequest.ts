import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryHoldReleaseRequest {
  /**
   * `released` (default): freed early. `cancelled`: the program it was held for fell through.
   */
  reason?: CreateInventoryHoldReleaseRequestReasonEnum;
}

export enum CreateInventoryHoldReleaseRequestReasonEnum {
  Cancelled = 'cancelled',
  Released = 'released'
}

export function CreateInventoryHoldReleaseRequestFromJSON(json: any): CreateInventoryHoldReleaseRequest {
  return CreateInventoryHoldReleaseRequestFromJSONTyped(json, false);
}

export function CreateInventoryHoldReleaseRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryHoldReleaseRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateInventoryHoldReleaseRequestToJSON(value?: CreateInventoryHoldReleaseRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
  };
}

