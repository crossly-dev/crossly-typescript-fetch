import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPassportResponseDataAuthenticated,
  GetBuyerPassportResponseDataAuthenticatedFromJSON,
  GetBuyerPassportResponseDataAuthenticatedFromJSONTyped,
  GetBuyerPassportResponseDataAuthenticatedToJSON,
} from './GetBuyerPassportResponseDataAuthenticated.ts';
import {
  GetBuyerPassportResponseDataDetails,
  GetBuyerPassportResponseDataDetailsFromJSON,
  GetBuyerPassportResponseDataDetailsFromJSONTyped,
  GetBuyerPassportResponseDataDetailsToJSON,
} from './GetBuyerPassportResponseDataDetails.ts';
import {
  GetBuyerPassportResponseDataGrading,
  GetBuyerPassportResponseDataGradingFromJSON,
  GetBuyerPassportResponseDataGradingFromJSONTyped,
  GetBuyerPassportResponseDataGradingToJSON,
} from './GetBuyerPassportResponseDataGrading.ts';
import {
  GetBuyerPassportResponseDataHistory,
  GetBuyerPassportResponseDataHistoryFromJSON,
  GetBuyerPassportResponseDataHistoryFromJSONTyped,
  GetBuyerPassportResponseDataHistoryToJSON,
} from './GetBuyerPassportResponseDataHistory.ts';
import {
  GetBuyerPassportResponseDataHolder,
  GetBuyerPassportResponseDataHolderFromJSON,
  GetBuyerPassportResponseDataHolderFromJSONTyped,
  GetBuyerPassportResponseDataHolderToJSON,
} from './GetBuyerPassportResponseDataHolder.ts';
import {
  GetBuyerPassportResponseDataItem,
  GetBuyerPassportResponseDataItemFromJSON,
  GetBuyerPassportResponseDataItemFromJSONTyped,
  GetBuyerPassportResponseDataItemToJSON,
} from './GetBuyerPassportResponseDataItem.ts';
import {
  GetBuyerPassportResponseDataTimeline,
  GetBuyerPassportResponseDataTimelineFromJSON,
  GetBuyerPassportResponseDataTimelineFromJSONTyped,
  GetBuyerPassportResponseDataTimelineToJSON,
} from './GetBuyerPassportResponseDataTimeline.ts';
import {
  GetBuyerPassportResponseDataVerdict,
  GetBuyerPassportResponseDataVerdictFromJSON,
  GetBuyerPassportResponseDataVerdictFromJSONTyped,
  GetBuyerPassportResponseDataVerdictToJSON,
} from './GetBuyerPassportResponseDataVerdict.ts';

export interface GetBuyerPassportResponseData {
  code: string;
  url: string;
  status: string;
  item: GetBuyerPassportResponseDataItem;
  details: GetBuyerPassportResponseDataDetails;
  authenticated?: GetBuyerPassportResponseDataAuthenticated | null;
  grading?: GetBuyerPassportResponseDataGrading | null;
  custody: string;
  owners: number;
  history: Array<GetBuyerPassportResponseDataHistory>;
  timeline: Array<GetBuyerPassportResponseDataTimeline>;
  holder: GetBuyerPassportResponseDataHolder;
  inOwnersHands: boolean;
  youOwnIt: boolean;
  claimableWithCode: boolean;
  registeredAt: string;
  hasNfcTag: boolean;
  verdict: GetBuyerPassportResponseDataVerdict;
}

export function GetBuyerPassportResponseDataFromJSON(json: any): GetBuyerPassportResponseData {
  return GetBuyerPassportResponseDataFromJSONTyped(json, false);
}

export function GetBuyerPassportResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPassportResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'url': json['url'],
    'status': json['status'],
    'item': GetBuyerPassportResponseDataItemFromJSON(json['item']),
    'details': GetBuyerPassportResponseDataDetailsFromJSON(json['details']),
    'authenticated': !exists(json, 'authenticated') ? undefined : GetBuyerPassportResponseDataAuthenticatedFromJSON(json['authenticated']),
    'grading': !exists(json, 'grading') ? undefined : GetBuyerPassportResponseDataGradingFromJSON(json['grading']),
    'custody': json['custody'],
    'owners': json['owners'],
    'history': ((json['history'] as Array<any>).map(GetBuyerPassportResponseDataHistoryFromJSON)),
    'timeline': ((json['timeline'] as Array<any>).map(GetBuyerPassportResponseDataTimelineFromJSON)),
    'holder': GetBuyerPassportResponseDataHolderFromJSON(json['holder']),
    'inOwnersHands': json['inOwnersHands'],
    'youOwnIt': json['youOwnIt'],
    'claimableWithCode': json['claimableWithCode'],
    'registeredAt': json['registeredAt'],
    'hasNfcTag': json['hasNfcTag'],
    'verdict': GetBuyerPassportResponseDataVerdictFromJSON(json['verdict']),
  };
}

export function GetBuyerPassportResponseDataToJSON(value?: GetBuyerPassportResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'url': value.url,
    'status': value.status,
    'item': GetBuyerPassportResponseDataItemToJSON(value.item),
    'details': GetBuyerPassportResponseDataDetailsToJSON(value.details),
    'authenticated': GetBuyerPassportResponseDataAuthenticatedToJSON(value.authenticated),
    'grading': GetBuyerPassportResponseDataGradingToJSON(value.grading),
    'custody': value.custody,
    'owners': value.owners,
    'history': ((value.history as Array<any>).map(GetBuyerPassportResponseDataHistoryToJSON)),
    'timeline': ((value.timeline as Array<any>).map(GetBuyerPassportResponseDataTimelineToJSON)),
    'holder': GetBuyerPassportResponseDataHolderToJSON(value.holder),
    'inOwnersHands': value.inOwnersHands,
    'youOwnIt': value.youOwnIt,
    'claimableWithCode': value.claimableWithCode,
    'registeredAt': value.registeredAt,
    'hasNfcTag': value.hasNfcTag,
    'verdict': GetBuyerPassportResponseDataVerdictToJSON(value.verdict),
  };
}

