import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestFromJSONTyped,
  CreateListingTagRenameRequestToJSON,
} from '../listing/CreateListingTagRenameRequest.ts';
import {
  GetAnalyticDashboardResponseSellThroughCohortPrev,
  GetAnalyticDashboardResponseSellThroughCohortPrevFromJSON,
  GetAnalyticDashboardResponseSellThroughCohortPrevFromJSONTyped,
  GetAnalyticDashboardResponseSellThroughCohortPrevToJSON,
} from './GetAnalyticDashboardResponseSellThroughCohortPrev.ts';
import {
  GetAnalyticOfferResponseDataKpisOffersDelta,
  GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON,
  GetAnalyticOfferResponseDataKpisOffersDeltaFromJSONTyped,
  GetAnalyticOfferResponseDataKpisOffersDeltaToJSON,
} from './GetAnalyticOfferResponseDataKpisOffersDelta.ts';

export interface GetAnalyticDashboardResponseSellThroughCohort {
  window: CreateListingTagRenameRequest;
  maturityDays: number;
  rate?: number | null;
  sold: number;
  n: number;
  immature: number;
  prev?: GetAnalyticDashboardResponseSellThroughCohortPrev | null;
  delta: GetAnalyticOfferResponseDataKpisOffersDelta;
}

export function GetAnalyticDashboardResponseSellThroughCohortFromJSON(json: any): GetAnalyticDashboardResponseSellThroughCohort {
  return GetAnalyticDashboardResponseSellThroughCohortFromJSONTyped(json, false);
}

export function GetAnalyticDashboardResponseSellThroughCohortFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticDashboardResponseSellThroughCohort {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'window': CreateListingTagRenameRequestFromJSON(json['window']),
    'maturityDays': json['maturityDays'],
    'rate': !exists(json, 'rate') ? undefined : json['rate'],
    'sold': json['sold'],
    'n': json['n'],
    'immature': json['immature'],
    'prev': !exists(json, 'prev') ? undefined : GetAnalyticDashboardResponseSellThroughCohortPrevFromJSON(json['prev']),
    'delta': GetAnalyticOfferResponseDataKpisOffersDeltaFromJSON(json['delta']),
  };
}

export function GetAnalyticDashboardResponseSellThroughCohortToJSON(value?: GetAnalyticDashboardResponseSellThroughCohort | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'window': CreateListingTagRenameRequestToJSON(value.window),
    'maturityDays': value.maturityDays,
    'rate': value.rate,
    'sold': value.sold,
    'n': value.n,
    'immature': value.immature,
    'prev': GetAnalyticDashboardResponseSellThroughCohortPrevToJSON(value.prev),
    'delta': GetAnalyticOfferResponseDataKpisOffersDeltaToJSON(value.delta),
  };
}

