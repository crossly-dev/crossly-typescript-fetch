import { exists, mapValues } from '../../runtime.ts';
import {
  GetSellerShareTargetResponseDataMilestones,
  GetSellerShareTargetResponseDataMilestonesFromJSON,
  GetSellerShareTargetResponseDataMilestonesFromJSONTyped,
  GetSellerShareTargetResponseDataMilestonesToJSON,
} from './GetSellerShareTargetResponseDataMilestones.ts';
import {
  GetSellerShareTargetResponseDataStats,
  GetSellerShareTargetResponseDataStatsFromJSON,
  GetSellerShareTargetResponseDataStatsFromJSONTyped,
  GetSellerShareTargetResponseDataStatsToJSON,
} from './GetSellerShareTargetResponseDataStats.ts';
import {
  PageUrlImageUrl,
  PageUrlImageUrlFromJSON,
  PageUrlImageUrlFromJSONTyped,
  PageUrlImageUrlToJSON,
} from '../common/PageUrlImageUrl.ts';

export interface GetSellerShareTargetResponseData {
  handle: string;
  profile: PageUrlImageUrl;
  stats: Array<GetSellerShareTargetResponseDataStats>;
  milestones: Array<GetSellerShareTargetResponseDataMilestones>;
}

export function GetSellerShareTargetResponseDataFromJSON(json: any): GetSellerShareTargetResponseData {
  return GetSellerShareTargetResponseDataFromJSONTyped(json, false);
}

export function GetSellerShareTargetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerShareTargetResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'handle': json['handle'],
    'profile': PageUrlImageUrlFromJSON(json['profile']),
    'stats': ((json['stats'] as Array<any>).map(GetSellerShareTargetResponseDataStatsFromJSON)),
    'milestones': ((json['milestones'] as Array<any>).map(GetSellerShareTargetResponseDataMilestonesFromJSON)),
  };
}

export function GetSellerShareTargetResponseDataToJSON(value?: GetSellerShareTargetResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'handle': value.handle,
    'profile': PageUrlImageUrlToJSON(value.profile),
    'stats': ((value.stats as Array<any>).map(GetSellerShareTargetResponseDataStatsToJSON)),
    'milestones': ((value.milestones as Array<any>).map(GetSellerShareTargetResponseDataMilestonesToJSON)),
  };
}

