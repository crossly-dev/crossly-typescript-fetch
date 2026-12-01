import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldInteractiveDesignSubmitResponseDataVersionReport,
  CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSON,
  CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSONTyped,
  CreateWorldInteractiveDesignSubmitResponseDataVersionReportToJSON,
} from './CreateWorldInteractiveDesignSubmitResponseDataVersionReport.ts';

export interface CreateWorldInteractiveDesignSubmitResponseDataVersion {
  source?: string | null;
  id: string;
  version: number;
  state: string;
  sha256: string;
  bytes: number;
  report: CreateWorldInteractiveDesignSubmitResponseDataVersionReport;
  submittedAt: Date;
  decisionNote?: string | null;
  decidedAt?: Date | null;
  withdrawnAt?: Date | null;
  withdrawnReason?: string | null;
}

export function CreateWorldInteractiveDesignSubmitResponseDataVersionFromJSON(json: any): CreateWorldInteractiveDesignSubmitResponseDataVersion {
  return CreateWorldInteractiveDesignSubmitResponseDataVersionFromJSONTyped(json, false);
}

export function CreateWorldInteractiveDesignSubmitResponseDataVersionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignSubmitResponseDataVersion {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': !exists(json, 'source') ? undefined : json['source'],
    'id': json['id'],
    'version': json['version'],
    'state': json['state'],
    'sha256': json['sha256'],
    'bytes': json['bytes'],
    'report': CreateWorldInteractiveDesignSubmitResponseDataVersionReportFromJSON(json['report']),
    'submittedAt': (new Date(json['submittedAt'])),
    'decisionNote': !exists(json, 'decisionNote') ? undefined : json['decisionNote'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
    'withdrawnAt': !exists(json, 'withdrawnAt') ? undefined : (json['withdrawnAt'] === null ? null : new Date(json['withdrawnAt'])),
    'withdrawnReason': !exists(json, 'withdrawnReason') ? undefined : json['withdrawnReason'],
  };
}

export function CreateWorldInteractiveDesignSubmitResponseDataVersionToJSON(value?: CreateWorldInteractiveDesignSubmitResponseDataVersion | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'id': value.id,
    'version': value.version,
    'state': value.state,
    'sha256': value.sha256,
    'bytes': value.bytes,
    'report': CreateWorldInteractiveDesignSubmitResponseDataVersionReportToJSON(value.report),
    'submittedAt': (value.submittedAt.toISOString()),
    'decisionNote': value.decisionNote,
    'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
    'withdrawnAt': value.withdrawnAt === undefined ? undefined : (value.withdrawnAt === null ? null : value.withdrawnAt.toISOString()),
    'withdrawnReason': value.withdrawnReason,
  };
}

