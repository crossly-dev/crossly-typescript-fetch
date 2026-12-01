import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestFromJSONTyped,
  CreateListingTagRenameRequestToJSON,
} from '../listing/CreateListingTagRenameRequest.ts';

/**
 * Additive to the C0 contract: the equally long period before `range` (a spotlight's "vs previous period"),
 * for timeframed sales scalars on a range other than `all`. Public: `value` only in exact mode.
 */
export interface ListProfileStatsItemCompare {
  range: CreateListingTagRenameRequest;
  text: string;
  value?: number | null;
  deltaBps?: number | null;
}

export function ListProfileStatsItemCompareFromJSON(json: any): ListProfileStatsItemCompare {
  return ListProfileStatsItemCompareFromJSONTyped(json, false);
}

export function ListProfileStatsItemCompareFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemCompare {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'range': CreateListingTagRenameRequestFromJSON(json['range']),
    'text': json['text'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'deltaBps': !exists(json, 'deltaBps') ? undefined : json['deltaBps'],
  };
}

export function ListProfileStatsItemCompareToJSON(value?: ListProfileStatsItemCompare | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'range': CreateListingTagRenameRequestToJSON(value.range),
    'text': value.text,
    'value': value.value,
    'deltaBps': value.deltaBps,
  };
}

