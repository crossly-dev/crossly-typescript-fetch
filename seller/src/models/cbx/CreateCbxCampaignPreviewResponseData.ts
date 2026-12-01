import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxCampaignPreviewResponseDataAllocations,
  CreateCbxCampaignPreviewResponseDataAllocationsFromJSON,
  CreateCbxCampaignPreviewResponseDataAllocationsFromJSONTyped,
  CreateCbxCampaignPreviewResponseDataAllocationsToJSON,
} from './CreateCbxCampaignPreviewResponseDataAllocations.ts';

export interface CreateCbxCampaignPreviewResponseData {
  recipientCount: number;
  totalBaseUnits: string;
  poolBalanceBaseUnits: string;
  hash: string;
  allocations: Array<CreateCbxCampaignPreviewResponseDataAllocations>;
  allocationsTruncated: boolean;
}

export function CreateCbxCampaignPreviewResponseDataFromJSON(json: any): CreateCbxCampaignPreviewResponseData {
  return CreateCbxCampaignPreviewResponseDataFromJSONTyped(json, false);
}

export function CreateCbxCampaignPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCampaignPreviewResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipientCount': json['recipientCount'],
    'totalBaseUnits': json['totalBaseUnits'],
    'poolBalanceBaseUnits': json['poolBalanceBaseUnits'],
    'hash': json['hash'],
    'allocations': ((json['allocations'] as Array<any>).map(CreateCbxCampaignPreviewResponseDataAllocationsFromJSON)),
    'allocationsTruncated': json['allocationsTruncated'],
  };
}

export function CreateCbxCampaignPreviewResponseDataToJSON(value?: CreateCbxCampaignPreviewResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipientCount': value.recipientCount,
    'totalBaseUnits': value.totalBaseUnits,
    'poolBalanceBaseUnits': value.poolBalanceBaseUnits,
    'hash': value.hash,
    'allocations': ((value.allocations as Array<any>).map(CreateCbxCampaignPreviewResponseDataAllocationsToJSON)),
    'allocationsTruncated': value.allocationsTruncated,
  };
}

