import { exists, mapValues } from '../../runtime.ts';
import {
  SeriesIdWeightBps,
  SeriesIdWeightBpsFromJSON,
  SeriesIdWeightBpsFromJSONTyped,
  SeriesIdWeightBpsToJSON,
} from '../common/SeriesIdWeightBps.ts';

export interface CreateVaultMarketShareAutoInvestUpdateRequest {
  amountCents?: number | null;
  every?: CreateVaultMarketShareAutoInvestUpdateRequestEveryEnum;
  seriesIds?: Array<string> | null;
  targets?: Array<SeriesIdWeightBps> | null;
  maxPremiumBps?: number | null;
  rebalance?: boolean | null;
  status?: CreateVaultMarketShareAutoInvestUpdateRequestStatusEnum;
}

export enum CreateVaultMarketShareAutoInvestUpdateRequestEveryEnum {
  Weekly = 'weekly',
  Monthly = 'monthly'
}/**
*/
export enum CreateVaultMarketShareAutoInvestUpdateRequestStatusEnum {
  Active = 'active',
  Paused = 'paused',
  Cancelled = 'cancelled'
}

export function CreateVaultMarketShareAutoInvestUpdateRequestFromJSON(json: any): CreateVaultMarketShareAutoInvestUpdateRequest {
  return CreateVaultMarketShareAutoInvestUpdateRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareAutoInvestUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareAutoInvestUpdateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'every': !exists(json, 'every') ? undefined : json['every'],
    'seriesIds': !exists(json, 'seriesIds') ? undefined : json['seriesIds'],
    'targets': !exists(json, 'targets') ? undefined : (json['targets'] === null ? null : (json['targets'] as Array<any>).map(SeriesIdWeightBpsFromJSON)),
    'maxPremiumBps': !exists(json, 'maxPremiumBps') ? undefined : json['maxPremiumBps'],
    'rebalance': !exists(json, 'rebalance') ? undefined : json['rebalance'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function CreateVaultMarketShareAutoInvestUpdateRequestToJSON(value?: CreateVaultMarketShareAutoInvestUpdateRequest | null): any {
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
    'maxPremiumBps': value.maxPremiumBps,
    'rebalance': value.rebalance,
    'status': value.status,
  };
}

