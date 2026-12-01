import { exists, mapValues } from '../../runtime.ts';
import {
  GetWholesaleOverviewResponseDataCounts,
  GetWholesaleOverviewResponseDataCountsFromJSON,
  GetWholesaleOverviewResponseDataCountsFromJSONTyped,
  GetWholesaleOverviewResponseDataCountsToJSON,
} from './GetWholesaleOverviewResponseDataCounts.ts';
import {
  GetWholesaleOverviewResponseDataKpis,
  GetWholesaleOverviewResponseDataKpisFromJSON,
  GetWholesaleOverviewResponseDataKpisFromJSONTyped,
  GetWholesaleOverviewResponseDataKpisToJSON,
} from './GetWholesaleOverviewResponseDataKpis.ts';
import {
  GetWholesaleOverviewResponseDataProfile,
  GetWholesaleOverviewResponseDataProfileFromJSON,
  GetWholesaleOverviewResponseDataProfileFromJSONTyped,
  GetWholesaleOverviewResponseDataProfileToJSON,
} from './GetWholesaleOverviewResponseDataProfile.ts';
import {
  ListWholesaleSetupStepsItem,
  ListWholesaleSetupStepsItemFromJSON,
  ListWholesaleSetupStepsItemFromJSONTyped,
  ListWholesaleSetupStepsItemToJSON,
} from './ListWholesaleSetupStepsItem.ts';

export interface GetWholesaleOverviewResponseData {
  profile: GetWholesaleOverviewResponseDataProfile;
  kpis: GetWholesaleOverviewResponseDataKpis;
  checklist: Array<ListWholesaleSetupStepsItem>;
  counts: GetWholesaleOverviewResponseDataCounts;
  previewPath?: string | null;
  sellerUsername: string;
}

export function GetWholesaleOverviewResponseDataFromJSON(json: any): GetWholesaleOverviewResponseData {
  return GetWholesaleOverviewResponseDataFromJSONTyped(json, false);
}

export function GetWholesaleOverviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleOverviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'profile': GetWholesaleOverviewResponseDataProfileFromJSON(json['profile']),
    'kpis': GetWholesaleOverviewResponseDataKpisFromJSON(json['kpis']),
    'checklist': ((json['checklist'] as Array<any>).map(ListWholesaleSetupStepsItemFromJSON)),
    'counts': GetWholesaleOverviewResponseDataCountsFromJSON(json['counts']),
    'previewPath': !exists(json, 'previewPath') ? undefined : json['previewPath'],
    'sellerUsername': json['sellerUsername'],
  };
}

export function GetWholesaleOverviewResponseDataToJSON(value?: GetWholesaleOverviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'profile': GetWholesaleOverviewResponseDataProfileToJSON(value.profile),
    'kpis': GetWholesaleOverviewResponseDataKpisToJSON(value.kpis),
    'checklist': ((value.checklist as Array<any>).map(ListWholesaleSetupStepsItemToJSON)),
    'counts': GetWholesaleOverviewResponseDataCountsToJSON(value.counts),
    'previewPath': value.previewPath,
    'sellerUsername': value.sellerUsername,
  };
}

