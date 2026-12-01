import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerWholesaleCartResponseDataGroupsMinimum {
  /**
   * The minimum that applies (0 = none).
   */
  requiredCents: number;
  subtotalCents: number;
  /**
   * 0..1 for the progress bar.
   */
  ratio: number;
  remainingCents: number;
  met: boolean;
  /**
   * Which minimum it is: the first-order minimum the first time, the reorder one after.
   */
  kind: GetBuyerWholesaleCartResponseDataGroupsMinimumKindEnum;
}

export enum GetBuyerWholesaleCartResponseDataGroupsMinimumKindEnum {
  None = 'none',
  Order = 'order',
  FirstOrder = 'first_order',
  Reorder = 'reorder'
}

export function GetBuyerWholesaleCartResponseDataGroupsMinimumFromJSON(json: any): GetBuyerWholesaleCartResponseDataGroupsMinimum {
  return GetBuyerWholesaleCartResponseDataGroupsMinimumFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCartResponseDataGroupsMinimumFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseDataGroupsMinimum {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'requiredCents': json['requiredCents'],
    'subtotalCents': json['subtotalCents'],
    'ratio': json['ratio'],
    'remainingCents': json['remainingCents'],
    'met': json['met'],
    'kind': json['kind'],
  };
}

export function GetBuyerWholesaleCartResponseDataGroupsMinimumToJSON(value?: GetBuyerWholesaleCartResponseDataGroupsMinimum | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'requiredCents': value.requiredCents,
    'subtotalCents': value.subtotalCents,
    'ratio': value.ratio,
    'remainingCents': value.remainingCents,
    'met': value.met,
    'kind': value.kind,
  };
}

