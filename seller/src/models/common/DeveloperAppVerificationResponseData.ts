import { exists, mapValues } from '../../runtime.ts';
import {
  DeveloperAppVerificationResponseDataTxtRecord,
  DeveloperAppVerificationResponseDataTxtRecordFromJSON,
  DeveloperAppVerificationResponseDataTxtRecordFromJSONTyped,
  DeveloperAppVerificationResponseDataTxtRecordToJSON,
} from './DeveloperAppVerificationResponseDataTxtRecord.ts';

export interface DeveloperAppVerificationResponseData {
  appId: string;
  status: DeveloperAppVerificationResponseDataStatusEnum;
  domain?: string | null;
  txtRecord: DeveloperAppVerificationResponseDataTxtRecord;
  domainVerifiedAt?: string | null;
  requestedScopes: Array<string>;
  approvedScopes: Array<string>;
  scopeDecisions: { [key: string]: any; };
  justifications: { [key: string]: any; };
  privacyPolicyUrl?: string | null;
  termsUrl?: string | null;
  supportEmail?: string | null;
  demoUrl?: string | null;
  readyToSubmit: boolean;
  blockers: Array<string>;
  submittedAt?: string | null;
  reviewedAt?: string | null;
  reviewNotes?: string | null;
  revokedAt?: string | null;
  revokeReason?: string | null;
  updatedAt: string;
}

export enum DeveloperAppVerificationResponseDataStatusEnum {
  Draft = 'draft',
  Submitted = 'submitted',
  Rejected = 'rejected',
  Approved = 'approved',
  Revoked = 'revoked'
}

export function DeveloperAppVerificationResponseDataFromJSON(json: any): DeveloperAppVerificationResponseData {
  return DeveloperAppVerificationResponseDataFromJSONTyped(json, false);
}

export function DeveloperAppVerificationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppVerificationResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appId': json['appId'],
    'status': json['status'],
    'domain': !exists(json, 'domain') ? undefined : json['domain'],
    'txtRecord': DeveloperAppVerificationResponseDataTxtRecordFromJSON(json['txtRecord']),
    'domainVerifiedAt': !exists(json, 'domainVerifiedAt') ? undefined : json['domainVerifiedAt'],
    'requestedScopes': json['requestedScopes'],
    'approvedScopes': json['approvedScopes'],
    'scopeDecisions': json['scopeDecisions'],
    'justifications': json['justifications'],
    'privacyPolicyUrl': !exists(json, 'privacyPolicyUrl') ? undefined : json['privacyPolicyUrl'],
    'termsUrl': !exists(json, 'termsUrl') ? undefined : json['termsUrl'],
    'supportEmail': !exists(json, 'supportEmail') ? undefined : json['supportEmail'],
    'demoUrl': !exists(json, 'demoUrl') ? undefined : json['demoUrl'],
    'readyToSubmit': json['readyToSubmit'],
    'blockers': json['blockers'],
    'submittedAt': !exists(json, 'submittedAt') ? undefined : json['submittedAt'],
    'reviewedAt': !exists(json, 'reviewedAt') ? undefined : json['reviewedAt'],
    'reviewNotes': !exists(json, 'reviewNotes') ? undefined : json['reviewNotes'],
    'revokedAt': !exists(json, 'revokedAt') ? undefined : json['revokedAt'],
    'revokeReason': !exists(json, 'revokeReason') ? undefined : json['revokeReason'],
    'updatedAt': json['updatedAt'],
  };
}

export function DeveloperAppVerificationResponseDataToJSON(value?: DeveloperAppVerificationResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appId': value.appId,
    'status': value.status,
    'domain': value.domain,
    'txtRecord': DeveloperAppVerificationResponseDataTxtRecordToJSON(value.txtRecord),
    'domainVerifiedAt': value.domainVerifiedAt,
    'requestedScopes': value.requestedScopes,
    'approvedScopes': value.approvedScopes,
    'scopeDecisions': value.scopeDecisions,
    'justifications': value.justifications,
    'privacyPolicyUrl': value.privacyPolicyUrl,
    'termsUrl': value.termsUrl,
    'supportEmail': value.supportEmail,
    'demoUrl': value.demoUrl,
    'readyToSubmit': value.readyToSubmit,
    'blockers': value.blockers,
    'submittedAt': value.submittedAt,
    'reviewedAt': value.reviewedAt,
    'reviewNotes': value.reviewNotes,
    'revokedAt': value.revokedAt,
    'revokeReason': value.revokeReason,
    'updatedAt': value.updatedAt,
  };
}

