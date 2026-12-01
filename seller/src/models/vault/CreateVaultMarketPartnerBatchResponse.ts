import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPartnerBatchResponseCreated,
  CreateVaultMarketPartnerBatchResponseCreatedFromJSON,
  CreateVaultMarketPartnerBatchResponseCreatedFromJSONTyped,
  CreateVaultMarketPartnerBatchResponseCreatedToJSON,
} from './CreateVaultMarketPartnerBatchResponseCreated.ts';
import {
  LabelUrlTrackingCode,
  LabelUrlTrackingCodeFromJSON,
  LabelUrlTrackingCodeFromJSONTyped,
  LabelUrlTrackingCodeToJSON,
} from '../common/LabelUrlTrackingCode.ts';

export interface CreateVaultMarketPartnerBatchResponse {
  batchId: string;
  partnerCode: string;
  created: Array<CreateVaultMarketPartnerBatchResponseCreated>;
  label?: LabelUrlTrackingCode | null;
  labelError?: string | null;
}

export function CreateVaultMarketPartnerBatchResponseFromJSON(json: any): CreateVaultMarketPartnerBatchResponse {
  return CreateVaultMarketPartnerBatchResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPartnerBatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPartnerBatchResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'batchId': json['batchId'],
    'partnerCode': json['partnerCode'],
    'created': ((json['created'] as Array<any>).map(CreateVaultMarketPartnerBatchResponseCreatedFromJSON)),
    'label': !exists(json, 'label') ? undefined : LabelUrlTrackingCodeFromJSON(json['label']),
    'labelError': !exists(json, 'labelError') ? undefined : json['labelError'],
  };
}

export function CreateVaultMarketPartnerBatchResponseToJSON(value?: CreateVaultMarketPartnerBatchResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'batchId': value.batchId,
    'partnerCode': value.partnerCode,
    'created': ((value.created as Array<any>).map(CreateVaultMarketPartnerBatchResponseCreatedToJSON)),
    'label': LabelUrlTrackingCodeToJSON(value.label),
    'labelError': value.labelError,
  };
}

