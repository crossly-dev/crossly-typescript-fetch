import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerWholesaleCartResponseDataGroups,
  GetBuyerWholesaleCartResponseDataGroupsFromJSON,
  GetBuyerWholesaleCartResponseDataGroupsFromJSONTyped,
  GetBuyerWholesaleCartResponseDataGroupsToJSON,
} from './GetBuyerWholesaleCartResponseDataGroups.ts';
import {
  GetBuyerWholesaleCartResponseDataTaxExempt,
  GetBuyerWholesaleCartResponseDataTaxExemptFromJSON,
  GetBuyerWholesaleCartResponseDataTaxExemptFromJSONTyped,
  GetBuyerWholesaleCartResponseDataTaxExemptToJSON,
} from './GetBuyerWholesaleCartResponseDataTaxExempt.ts';
import {
  GetBuyerWholesaleCartResponseDataViolations,
  GetBuyerWholesaleCartResponseDataViolationsFromJSON,
  GetBuyerWholesaleCartResponseDataViolationsFromJSONTyped,
  GetBuyerWholesaleCartResponseDataViolationsToJSON,
} from './GetBuyerWholesaleCartResponseDataViolations.ts';

export interface GetBuyerWholesaleCartResponseData {
  groups: Array<GetBuyerWholesaleCartResponseDataGroups>;
  /**
   * Cart-wide violations not tied to a seller group (a catalog the buyer lost access to).
   */
  violations: Array<GetBuyerWholesaleCartResponseDataViolations>;
  taxExempt: GetBuyerWholesaleCartResponseDataTaxExempt;
}

export function GetBuyerWholesaleCartResponseDataFromJSON(json: any): GetBuyerWholesaleCartResponseData {
  return GetBuyerWholesaleCartResponseDataFromJSONTyped(json, false);
}

export function GetBuyerWholesaleCartResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerWholesaleCartResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groups': ((json['groups'] as Array<any>).map(GetBuyerWholesaleCartResponseDataGroupsFromJSON)),
    'violations': ((json['violations'] as Array<any>).map(GetBuyerWholesaleCartResponseDataViolationsFromJSON)),
    'taxExempt': GetBuyerWholesaleCartResponseDataTaxExemptFromJSON(json['taxExempt']),
  };
}

export function GetBuyerWholesaleCartResponseDataToJSON(value?: GetBuyerWholesaleCartResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'groups': ((value.groups as Array<any>).map(GetBuyerWholesaleCartResponseDataGroupsToJSON)),
    'violations': ((value.violations as Array<any>).map(GetBuyerWholesaleCartResponseDataViolationsToJSON)),
    'taxExempt': GetBuyerWholesaleCartResponseDataTaxExemptToJSON(value.taxExempt),
  };
}

