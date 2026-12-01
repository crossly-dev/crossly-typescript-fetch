import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketGradeToVaultItemSubmission {
  status: string;
  graderSlug: string;
  graderName: string;
  tierSlug?: string | null;
  inboundLabelUrl?: string | null;
  inboundTracking?: string | null;
  chargedCents: number;
  runCutoffAt?: string | null;
}

export function ListVaultMarketGradeToVaultItemSubmissionFromJSON(json: any): ListVaultMarketGradeToVaultItemSubmission {
  return ListVaultMarketGradeToVaultItemSubmissionFromJSONTyped(json, false);
}

export function ListVaultMarketGradeToVaultItemSubmissionFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemSubmission {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'graderSlug': json['graderSlug'],
    'graderName': json['graderName'],
    'tierSlug': !exists(json, 'tierSlug') ? undefined : json['tierSlug'],
    'inboundLabelUrl': !exists(json, 'inboundLabelUrl') ? undefined : json['inboundLabelUrl'],
    'inboundTracking': !exists(json, 'inboundTracking') ? undefined : json['inboundTracking'],
    'chargedCents': json['chargedCents'],
    'runCutoffAt': !exists(json, 'runCutoffAt') ? undefined : json['runCutoffAt'],
  };
}

export function ListVaultMarketGradeToVaultItemSubmissionToJSON(value?: ListVaultMarketGradeToVaultItemSubmission | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
    'graderSlug': value.graderSlug,
    'graderName': value.graderName,
    'tierSlug': value.tierSlug,
    'inboundLabelUrl': value.inboundLabelUrl,
    'inboundTracking': value.inboundTracking,
    'chargedCents': value.chargedCents,
    'runCutoffAt': value.runCutoffAt,
  };
}

