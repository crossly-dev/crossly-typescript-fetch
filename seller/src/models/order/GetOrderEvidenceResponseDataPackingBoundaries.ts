import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderEvidenceResponseDataPackingBoundaries {
  /**
   * Between clip `after` and clip `after + 1` (1-based clip numbers).
   */
  after: number;
  /**
   * Camera-off time by the server's clock, ms (null when it cannot be known).
   */
  gapMs?: number | null;
  state: GetOrderEvidenceResponseDataPackingBoundariesStateEnum;
  seals: Array<{ [key: string]: any; }>;
  detail: string;
}

export enum GetOrderEvidenceResponseDataPackingBoundariesStateEnum {
  Open = 'open',
  Discrepancy = 'discrepancy',
  Sealed = 'sealed'
}

export function GetOrderEvidenceResponseDataPackingBoundariesFromJSON(json: any): GetOrderEvidenceResponseDataPackingBoundaries {
  return GetOrderEvidenceResponseDataPackingBoundariesFromJSONTyped(json, false);
}

export function GetOrderEvidenceResponseDataPackingBoundariesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponseDataPackingBoundaries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'after': json['after'],
    'gapMs': !exists(json, 'gapMs') ? undefined : json['gapMs'],
    'state': json['state'],
    'seals': json['seals'],
    'detail': json['detail'],
  };
}

export function GetOrderEvidenceResponseDataPackingBoundariesToJSON(value?: GetOrderEvidenceResponseDataPackingBoundaries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'after': value.after,
    'gapMs': value.gapMs,
    'state': value.state,
    'seals': value.seals,
    'detail': value.detail,
  };
}

