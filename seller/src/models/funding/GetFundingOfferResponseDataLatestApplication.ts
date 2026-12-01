import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingApplyResponseDataUseBreakdown,
  CreateFundingApplyResponseDataUseBreakdownFromJSON,
  CreateFundingApplyResponseDataUseBreakdownFromJSONTyped,
  CreateFundingApplyResponseDataUseBreakdownToJSON,
} from './CreateFundingApplyResponseDataUseBreakdown.ts';

export interface GetFundingOfferResponseDataLatestApplication {
  id: string;
  status: string;
  requestedCents: number;
  intendedUse: string;
  uses: Array<string>;
  useBreakdown: Array<CreateFundingApplyResponseDataUseBreakdown>;
  legalName?: string | null;
  entityType?: string | null;
  yearsOperating?: number | null;
  termDays?: number | null;
  autorepayPct?: number | null;
  documentFileIds: Array<string>;
  attestedAt?: string | null;
  termsVersion?: string | null;
  previewLimitCents: number;
  decisionReasons: Array<string>;
  creditLineId?: string | null;
  reviewNote?: string | null;
  decidedAt?: string | null;
  createdAt: string;
}

export function GetFundingOfferResponseDataLatestApplicationFromJSON(json: any): GetFundingOfferResponseDataLatestApplication {
  return GetFundingOfferResponseDataLatestApplicationFromJSONTyped(json, false);
}

export function GetFundingOfferResponseDataLatestApplicationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingOfferResponseDataLatestApplication {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'requestedCents': json['requestedCents'],
    'intendedUse': json['intendedUse'],
    'uses': json['uses'],
    'useBreakdown': ((json['useBreakdown'] as Array<any>).map(CreateFundingApplyResponseDataUseBreakdownFromJSON)),
    'legalName': !exists(json, 'legalName') ? undefined : json['legalName'],
    'entityType': !exists(json, 'entityType') ? undefined : json['entityType'],
    'yearsOperating': !exists(json, 'yearsOperating') ? undefined : json['yearsOperating'],
    'termDays': !exists(json, 'termDays') ? undefined : json['termDays'],
    'autorepayPct': !exists(json, 'autorepayPct') ? undefined : json['autorepayPct'],
    'documentFileIds': json['documentFileIds'],
    'attestedAt': !exists(json, 'attestedAt') ? undefined : json['attestedAt'],
    'termsVersion': !exists(json, 'termsVersion') ? undefined : json['termsVersion'],
    'previewLimitCents': json['previewLimitCents'],
    'decisionReasons': json['decisionReasons'],
    'creditLineId': !exists(json, 'creditLineId') ? undefined : json['creditLineId'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'createdAt': json['createdAt'],
  };
}

export function GetFundingOfferResponseDataLatestApplicationToJSON(value?: GetFundingOfferResponseDataLatestApplication | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'requestedCents': value.requestedCents,
    'intendedUse': value.intendedUse,
    'uses': value.uses,
    'useBreakdown': ((value.useBreakdown as Array<any>).map(CreateFundingApplyResponseDataUseBreakdownToJSON)),
    'legalName': value.legalName,
    'entityType': value.entityType,
    'yearsOperating': value.yearsOperating,
    'termDays': value.termDays,
    'autorepayPct': value.autorepayPct,
    'documentFileIds': value.documentFileIds,
    'attestedAt': value.attestedAt,
    'termsVersion': value.termsVersion,
    'previewLimitCents': value.previewLimitCents,
    'decisionReasons': value.decisionReasons,
    'creditLineId': value.creditLineId,
    'reviewNote': value.reviewNote,
    'decidedAt': value.decidedAt,
    'createdAt': value.createdAt,
  };
}

