import { exists, mapValues } from '../../runtime.ts';
export interface MinQtyPercentBps {
  minQty: number;
  percentBps: number;
}

export function MinQtyPercentBpsFromJSON(json: any): MinQtyPercentBps {
  return MinQtyPercentBpsFromJSONTyped(json, false);
}

export function MinQtyPercentBpsFromJSONTyped(json: any, ignoreDiscriminator: boolean): MinQtyPercentBps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minQty': json['minQty'],
    'percentBps': json['percentBps'],
  };
}

export function MinQtyPercentBpsToJSON(value?: MinQtyPercentBps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minQty': value.minQty,
    'percentBps': value.percentBps,
  };
}

