import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingTagRenameRequest,
  CreateListingTagRenameRequestFromJSON,
  CreateListingTagRenameRequestFromJSONTyped,
  CreateListingTagRenameRequestToJSON,
} from '../listing/CreateListingTagRenameRequest.ts';
import {
  GetSponsoredAdReportResponseDataCampaignsItem,
  GetSponsoredAdReportResponseDataCampaignsItemFromJSON,
  GetSponsoredAdReportResponseDataCampaignsItemFromJSONTyped,
  GetSponsoredAdReportResponseDataCampaignsItemToJSON,
} from './GetSponsoredAdReportResponseDataCampaignsItem.ts';
import {
  GetSponsoredAdReportResponseDataCatalogs,
  GetSponsoredAdReportResponseDataCatalogsFromJSON,
  GetSponsoredAdReportResponseDataCatalogsFromJSONTyped,
  GetSponsoredAdReportResponseDataCatalogsToJSON,
} from './GetSponsoredAdReportResponseDataCatalogs.ts';
import {
  GetSponsoredAdReportResponseDataDaily,
  GetSponsoredAdReportResponseDataDailyFromJSON,
  GetSponsoredAdReportResponseDataDailyFromJSONTyped,
  GetSponsoredAdReportResponseDataDailyToJSON,
} from './GetSponsoredAdReportResponseDataDaily.ts';
import {
  SponsoredAdCampaignResponseDataStats,
  SponsoredAdCampaignResponseDataStatsFromJSON,
  SponsoredAdCampaignResponseDataStatsFromJSONTyped,
  SponsoredAdCampaignResponseDataStatsToJSON,
} from '../common/SponsoredAdCampaignResponseDataStats.ts';

export interface GetSponsoredAdReportResponseData {
  range: CreateListingTagRenameRequest;
  totals: SponsoredAdCampaignResponseDataStats;
  daily: Array<GetSponsoredAdReportResponseDataDaily>;
  campaigns: Array<GetSponsoredAdReportResponseDataCampaignsItem>;
  /**
   * Per boosted catalog: impressions, clicks, spend, attributed trade orders and revenue, CTR and ROAS.
   */
  catalogs: Array<GetSponsoredAdReportResponseDataCatalogs>;
}

export function GetSponsoredAdReportResponseDataFromJSON(json: any): GetSponsoredAdReportResponseData {
  return GetSponsoredAdReportResponseDataFromJSONTyped(json, false);
}

export function GetSponsoredAdReportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdReportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'range': CreateListingTagRenameRequestFromJSON(json['range']),
    'totals': SponsoredAdCampaignResponseDataStatsFromJSON(json['totals']),
    'daily': ((json['daily'] as Array<any>).map(GetSponsoredAdReportResponseDataDailyFromJSON)),
    'campaigns': ((json['campaigns'] as Array<any>).map(GetSponsoredAdReportResponseDataCampaignsItemFromJSON)),
    'catalogs': ((json['catalogs'] as Array<any>).map(GetSponsoredAdReportResponseDataCatalogsFromJSON)),
  };
}

export function GetSponsoredAdReportResponseDataToJSON(value?: GetSponsoredAdReportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'range': CreateListingTagRenameRequestToJSON(value.range),
    'totals': SponsoredAdCampaignResponseDataStatsToJSON(value.totals),
    'daily': ((value.daily as Array<any>).map(GetSponsoredAdReportResponseDataDailyToJSON)),
    'campaigns': ((value.campaigns as Array<any>).map(GetSponsoredAdReportResponseDataCampaignsItemToJSON)),
    'catalogs': ((value.catalogs as Array<any>).map(GetSponsoredAdReportResponseDataCatalogsToJSON)),
  };
}

