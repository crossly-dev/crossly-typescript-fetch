import { exists, mapValues } from '../../runtime.ts';
import {
  SeriesIdWeightBps,
  SeriesIdWeightBpsFromJSON,
  SeriesIdWeightBpsFromJSONTyped,
  SeriesIdWeightBpsToJSON,
} from '../common/SeriesIdWeightBps.ts';

export interface CreateVaultMarketShareAutoInvestRequest {
  amountCents: number;
  every: CreateVaultMarketShareAutoInvestRequestEveryEnum;
  seriesIds?: Array<string> | null;
  targets?: Array<SeriesIdWeightBps> | null;
  basketId?: any | null;
  maxPremiumBps?: number | null;
  rebalance?: boolean | null;
  practice?: boolean | null;
  startAt?: any | null;
  requestId?: any | null;
}

export enum CreateVaultMarketShareAutoInvestRequestEveryEnum {
  Weekly = 'weekly',
  Monthly = 'monthly'
}

export function CreateVaultMarketShareAutoInvestRequestFromJSON(json: any): CreateVaultMarketShareAutoInvestRequest {
  return CreateVaultMarketShareAutoInvestRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareAutoInvestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareAutoInvestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': json['amountCents'],
    'every': json['every'],
    'seriesIds': !exists(json, 'seriesIds') ? undefined : json['seriesIds'],
    'targets': !exists(json, 'targets') ? undefined : (json['targets'] === null ? null : (json['targets'] as Array<any>).map(SeriesIdWeightBpsFromJSON)),
    'basketId': !exists(json, 'basketId') ? undefined : json['basketId'],
    'maxPremiumBps': !exists(json, 'maxPremiumBps') ? undefined : json['maxPremiumBps'],
    'rebalance': !exists(json, 'rebalance') ? undefined : json['rebalance'],
    'practice': !exists(json, 'practice') ? undefined : json['practice'],
    'startAt': !exists(json, 'startAt') ? undefined : json['startAt'],
    'requestId': !exists(json, 'requestId') ? undefined : json['requestId'],
  };
}

export function CreateVaultMarketShareAutoInvestRequestToJSON(value?: CreateVaultMarketShareAutoInvestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'amountCents': value.amountCents,
    'every': value.every,
    'seriesIds': value.seriesIds,
    'targets': value.targets === undefined ? undefined : (value.targets === null ? null : (value.targets as Array<any>).map(SeriesIdWeightBpsToJSON)),
    'basketId': value.basketId,
    'maxPremiumBps': value.maxPremiumBps,
    'rebalance': value.rebalance,
    'practice': value.practice,
    'startAt': value.startAt,
    'requestId': value.requestId,
  };
}

