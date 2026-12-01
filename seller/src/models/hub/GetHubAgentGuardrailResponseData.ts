import { exists, mapValues } from '../../runtime.ts';
export interface GetHubAgentGuardrailResponseData {
  /**
   * The biggest discount an agent may stage, 1-100 (100 = no cap).
   */
  maxDiscountPct: number;
  /**
   * No agent price below this percent of the list price, 0-99 (0 = off).
   */
  offerFloorPct: number;
  /**
   * The most items (listings, recipients, codes) one change may touch, 1-5000.
   */
  maxBatchItems: number;
  /**
   * Hours a staged change waits for a decision before it expires, 1-720.
   */
  expiryHours: number;
}

export function GetHubAgentGuardrailResponseDataFromJSON(json: any): GetHubAgentGuardrailResponseData {
  return GetHubAgentGuardrailResponseDataFromJSONTyped(json, false);
}

export function GetHubAgentGuardrailResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubAgentGuardrailResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxDiscountPct': json['maxDiscountPct'],
    'offerFloorPct': json['offerFloorPct'],
    'maxBatchItems': json['maxBatchItems'],
    'expiryHours': json['expiryHours'],
  };
}

export function GetHubAgentGuardrailResponseDataToJSON(value?: GetHubAgentGuardrailResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxDiscountPct': value.maxDiscountPct,
    'offerFloorPct': value.offerFloorPct,
    'maxBatchItems': value.maxBatchItems,
    'expiryHours': value.expiryHours,
  };
}

